"""
Test Script: Send All 3 Alert Types to Mobile
Sends Energy, Water, and Waste alerts via SMS
"""

import asyncio
import sys
from datetime import datetime

# Import the SMS notifier
try:
    from sms_notifier import SMS_NOTIFIER
except ImportError:
    print("❌ Error: Cannot import sms_notifier")
    print("Make sure you're running this from the backend directory")
    sys.exit(1)


async def send_test_alerts():
    """Send all 3 types of alerts to mobile"""
    
    print("=" * 70)
    print("SMS ALERT TEST - Sending 3 Alerts to Mobile")
    print("=" * 70)
    print()
    
    # Check if SMS service is available
    if not SMS_NOTIFIER.sms_service_available:
        print("❌ SMS service not available!")
        print("Please check:")
        print("  1. bot_tool folder exists")
        print("  2. Twilio credentials in bot_tool/.env")
        print("  3. Dependencies installed (twilio, tenacity)")
        return
    
    print(f"📱 Target Phone: {SMS_NOTIFIER.config.TARGET_PHONE_NUMBER if hasattr(SMS_NOTIFIER, 'config') else '+919994196997'}")
    print(f"✅ SMS Service: Available")
    print(f"✅ Enabled: {SMS_NOTIFIER.enabled}")
    print()
    
    # Alert 1: Water Leak (CRITICAL)
    print("-" * 70)
    print("Alert 1/3: Water Leak Alert")
    print("-" * 70)
    
    water_alert = {
        "id": f"TEST-WATER-{int(datetime.now().timestamp())}",
        "severity": "CRITICAL",
        "resource": "water",
        "message": "Water anomaly detected (possible leak / tap left open)",
        "location": "SmartEco Campus - Block A",
        "flow_rate": 65.5,
        "created_at": datetime.now().isoformat()
    }
    
    print(f"Alert ID: {water_alert['id']}")
    print(f"Severity: {water_alert['severity']}")
    print(f"Resource: {water_alert['resource']}")
    print(f"Location: {water_alert['location']}")
    print()
    print("Sending SMS...")
    
    result1 = await SMS_NOTIFIER.send_notification(water_alert)
    
    if result1:
        print("✅ Water leak alert SMS sent successfully!")
    else:
        print("❌ Failed to send water leak alert")
    
    print()
    await asyncio.sleep(2)  # Wait 2 seconds between alerts
    
    
    # Alert 2: Energy Spike (HIGH)
    print("-" * 70)
    print("Alert 2/3: Energy Spike Alert")
    print("-" * 70)
    
    energy_alert = {
        "id": f"TEST-ENERGY-{int(datetime.now().timestamp())}",
        "severity": "HIGH",
        "resource": "energy",
        "message": "Energy spike detected (possible AC/lights left ON)",
        "location": "SmartEco Campus - Building B",
        "consumption": 185.0,
        "expected": 120.0,
        "created_at": datetime.now().isoformat()
    }
    
    print(f"Alert ID: {energy_alert['id']}")
    print(f"Severity: {energy_alert['severity']}")
    print(f"Resource: {energy_alert['resource']}")
    print(f"Location: {energy_alert['location']}")
    print()
    print("Sending SMS...")
    
    result2 = await SMS_NOTIFIER.send_notification(energy_alert)
    
    if result2:
        print("✅ Energy spike alert SMS sent successfully!")
    else:
        print("❌ Failed to send energy spike alert")
    
    print()
    await asyncio.sleep(2)  # Wait 2 seconds between alerts
    
    
    # Alert 3: Waste Overflow (HIGH - upgraded from MEDIUM for testing)
    print("-" * 70)
    print("Alert 3/3: Waste Overflow Alert")
    print("-" * 70)
    
    waste_alert = {
        "id": f"TEST-WASTE-{int(datetime.now().timestamp())}",
        "severity": "HIGH",  # Changed to HIGH so it sends SMS
        "resource": "waste",
        "message": "Waste Alert: Almost 90% is filled. Collection required.",
        "location": "SmartEco Campus - Main Building",
        "capacity": 90,
        "created_at": datetime.now().isoformat()
    }
    
    print(f"Alert ID: {waste_alert['id']}")
    print(f"Severity: {waste_alert['severity']}")
    print(f"Resource: {waste_alert['resource']}")
    print(f"Location: {waste_alert['location']}")
    print()
    print("Sending SMS...")
    
    result3 = await SMS_NOTIFIER.send_notification(waste_alert)
    
    if result3:
        print("✅ Waste overflow alert SMS sent successfully!")
    else:
        print("❌ Failed to send waste overflow alert")
    
    print()
    print("=" * 70)
    print("TEST SUMMARY")
    print("=" * 70)
    
    success_count = sum([result1, result2, result3])
    
    print(f"Total Alerts: 3")
    print(f"Successful: {success_count}")
    print(f"Failed: {3 - success_count}")
    print()
    
    if success_count == 3:
        print("🎉 All 3 SMS alerts sent successfully!")
        print("📱 Check your mobile phone (+919994196997)")
        print()
        print("You should receive 3 messages:")
        print("  1. 🚨 Water leak alert")
        print("  2. ⚡ Energy spike alert")
        print("  3. ♻️ Waste overflow alert")
    elif success_count > 0:
        print(f"⚠️  {success_count}/3 alerts sent successfully")
        print("Check the error messages above")
    else:
        print("❌ No alerts were sent")
        print("Please check:")
        print("  1. Twilio credentials in bot_tool/.env")
        print("  2. SMS_NOTIFICATIONS_ENABLED=true")
        print("  3. Rate limit not exceeded")
    
    print()
    print("=" * 70)
    
    # Show notification status
    status = SMS_NOTIFIER.get_status()
    print("NOTIFICATION SERVICE STATUS")
    print("=" * 70)
    print(f"Enabled: {status['enabled']}")
    print(f"Service Available: {status['service_available']}")
    print(f"Total Sent: {status['sent_count']}")
    print(f"Recent Alerts: {status['recent_alerts'][-5:]}")
    print("=" * 70)


if __name__ == "__main__":
    print()
    print("🚀 Starting SMS Alert Test...")
    print()
    
    # Run the async test
    asyncio.run(send_test_alerts())
    
    print()
    print("✅ Test completed!")
    print()
