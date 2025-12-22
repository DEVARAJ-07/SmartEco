"""
SMS Notification Service for SmartEco Alerts
Integrates bot_tool SMS service with alert system
"""

import sys
import os
import logging
from typing import Dict, Any, Optional
from datetime import datetime

# Add bot tool to path (handling space in directory name)
import importlib.util

def import_bot_tool_module(module_name):
    """Dynamically import module from 'bot tool' directory and clean up path"""
    try:
        # Try finding the directory with space
        base_dir = os.path.dirname(__file__)
        bot_tool_path = os.path.join(base_dir, 'bot tool')
        
        if not os.path.exists(bot_tool_path):
            # Fallback to underscore if renamed back
            bot_tool_path = os.path.join(base_dir, 'bot_tool')
            
        if os.path.exists(bot_tool_path):
            # Insert, import, then remove to avoid polluting global namespace for other modules like 'config'
            if bot_tool_path not in sys.path:
                sys.path.insert(0, bot_tool_path)
                try:
                    importlib.import_module(module_name)
                    # We also need 'templates' from there later, so maybe we should import them all now
                    importlib.import_module('templates')
                finally:
                    # Remove from path so 'import config' doesn't pick up bot_tool/config.py later
                    if bot_tool_path in sys.path:
                        sys.path.remove(bot_tool_path)
            return True
            
    except Exception as e:
        logger.error(f"Error setting up bot tool path: {e}")
    return False

# Trigger path setup
# We don't need to return the module here, just ensure it's loaded in sys.modules
import_bot_tool_module('sms_service')

import logging
logger = logging.getLogger(__name__)

class SMSNotifier:
    """Handles SMS notifications for SmartEco alerts"""
    
    def __init__(self, enabled: bool = True):
        self.enabled = enabled
        self.sent_alerts = set()  # Track sent alert IDs to avoid duplicates
        self.sms_service = None
        self.sms_service_available = False
        self._initialize_sms_service()
        
    def _initialize_sms_service(self):
        """Initialize SMS service from bot tool"""
        try:
            # Modules should be in sys.modules from import_bot_tool_module call
            # But to be safe, we might need to rely on them being there.
            import sms_service
            import templates
            
            self.SMSService = sms_service.SMSService
            self.service_instance = self.SMSService()
            
            # Map templates
            self.water_leak_alert = templates.water_leak_alert
            self.energy_alert = templates.energy_alert
            self.waste_alert = templates.waste_alert
            self.custom_alert = templates.custom_alert
            
            self.sms_service_available = True
            logger.info("✅ SMS service initialized successfully from bot tool")
            
        except ImportError as e:
            logger.warning(f"⚠️  SMS service not available (ImportError): {e}")
            self.enabled = False
            self.sms_service_available = False
        except Exception as e:
            logger.error(f"❌ Error initializing SMS service: {e}")
            self.enabled = False
            self.sms_service_available = False
    
    def should_notify(self, alert: Dict[str, Any]) -> bool:
        """Determine if alert should trigger SMS notification"""
        if not self.enabled or not self.sms_service_available:
            return False
            
        # Check if already sent
        alert_id = alert.get('id', '')
        if alert_id in self.sent_alerts:
            logger.debug(f"Alert {alert_id} already sent via SMS")
            return False
            
        # Check severity - only send for CRITICAL and HIGH
        severity = alert.get('severity', '').upper()
        if severity in ['CRITICAL', 'HIGH']:
            return True
            
        logger.debug(f"Alert severity '{severity}' does not require SMS")
        return False
    
    def format_message(self, alert: Dict[str, Any]) -> str:
        """Convert SmartEco alert to SMS message using templates"""
        resource = alert.get('resource', '').lower()
        location = alert.get('location', 'SmartEco Campus')
        message = alert.get('message', 'System alert')
        
        try:
            if resource == 'water':
                flow_rate = alert.get('flow_rate', 65.0)
                return self.water_leak_alert(location, flow_rate)
                
            elif resource == 'energy':
                consumption = alert.get('consumption', 180.0)
                expected = alert.get('expected', 120.0)
                return self.energy_alert(location, consumption, expected)
                
            elif resource == 'waste':
                capacity = alert.get('capacity', 85)
                return self.waste_alert(location, capacity)
                
            else:
                return self.custom_alert(message)
                
        except Exception as e:
            logger.error(f"Error formatting SMS message: {e}")
            return self.custom_alert(message)
    
    async def send_notification(self, alert: Dict[str, Any]) -> bool:
        """
        Send SMS notification for alert using Bot Tool service.
        Uses the default recipient configured in the bot tool.
        """
        if not self.should_notify(alert):
            return False
        
        alert_id = alert.get('id', 'UNKNOWN')
        
        try:
            # Format message using templates
            message = self.format_message(alert)
            
            # Send SMS using bot tool's service
            # Run in executor because standard Twilio client is blocking
            import asyncio
            loop = asyncio.get_event_loop()
            
            logger.info(f"Sending SMS for alert {alert_id} via Bot Tool...")
            
            result = await loop.run_in_executor(
                None, 
                self.service_instance.send_sms, 
                message
                # No recipients arg provided -> uses default from config
            )
            
            if result.get('success'):
                self.sent_alerts.add(alert_id)
                logger.info(f"✅ SMS sent successfully to {result.get('total_sent')} recipient(s)")
                return True
            else:
                logger.error(f"❌ Failed to send SMS: {result.get('error')}")
                return False
            
        except Exception as e:
            logger.error(f"❌ Error sending SMS notification: {e}")
            return False
    
    def get_status(self) -> Dict[str, Any]:
        """Get current notification service status"""
        status = {
            "enabled": self.enabled,
            "service_available": self.sms_service_available,
            "sent_count": len(self.sent_alerts),
            "recent_alerts": list(self.sent_alerts)[-10:]
        }
        
        # Add rate limit info if available
        if self.sms_service_available and hasattr(self.service_instance, 'rate_limiter'):
             status['rate_limit'] = self.service_instance.rate_limiter.get_status()
             
        return status
    
    def clear_sent_history(self):
        """Clear sent alerts history"""
        self.sent_alerts.clear()
        logger.info("Sent alerts history cleared")


# Global instance
SMS_NOTIFIER = SMSNotifier(
    enabled=os.getenv('SMS_NOTIFICATIONS_ENABLED', 'true').lower() == 'true'
)


# Convenience function for manual testing
def test_notification():
    """Test SMS notification with sample alert"""
    test_alert = {
        "id": "TEST-001",
        "severity": "CRITICAL",
        "resource": "water",
        "message": "Test water leak alert",
        "location": "Test Building",
        "flow_rate": 150.5,
        "created_at": datetime.now().isoformat()
    }
    
    import asyncio
    result = asyncio.run(SMS_NOTIFIER.send_notification(test_alert))
    print(f"Test notification result: {'Success' if result else 'Failed'}")
    return result


if __name__ == "__main__":
    # Test the notifier
    print("=" * 60)
    print("Testing SMS Notifier Service")
    print("=" * 60)
    print()
    
    print("Service Status:")
    status = SMS_NOTIFIER.get_status()
    for key, value in status.items():
        print(f"  {key}: {value}")
    print()
    
    if SMS_NOTIFIER.sms_service_available:
        print("Running test notification...")
        test_notification()
    else:
        print("SMS service not available - skipping test")
