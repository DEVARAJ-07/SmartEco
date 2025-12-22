"""
MOBILE ALERT TESTING SCRIPT
===========================
Comprehensive test to ensure SMS alerts are delivered to your mobile phone.
Tests all alert types and verifies Twilio configuration.
"""

import asyncio
import sys
import os
from datetime import datetime
from typing import Dict, Any

# Color codes for terminal output
class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    YELLOW = '\033[93m'
    BLUE = '\033[94m'
    CYAN = '\033[96m'
    BOLD = '\033[1m'
    END = '\033[0m'

def print_header(text: str):
    """Print formatted header"""
    print(f"\n{Colors.BOLD}{Colors.CYAN}{'='*80}{Colors.END}")
    print(f"{Colors.BOLD}{Colors.CYAN}{text.center(80)}{Colors.END}")
    print(f"{Colors.BOLD}{Colors.CYAN}{'='*80}{Colors.END}\n")

def print_success(text: str):
    """Print success message"""
    print(f"{Colors.GREEN}✅ {text}{Colors.END}")

def print_error(text: str):
    """Print error message"""
    print(f"{Colors.RED}❌ {text}{Colors.END}")

def print_warning(text: str):
    """Print warning message"""
    print(f"{Colors.YELLOW}⚠️  {text}{Colors.END}")

def print_info(text: str):
    """Print info message"""
    print(f"{Colors.BLUE}ℹ️  {text}{Colors.END}")


async def test_twilio_config():
    """Test Twilio configuration"""
    print_header("STEP 1: TESTING TWILIO CONFIGURATION")
    
    try:
        # Add bot tool to path
        import importlib.util
        base_dir = os.path.dirname(__file__)
        bot_tool_path = os.path.join(base_dir, 'bot tool')
        if not os.path.exists(bot_tool_path):
             bot_tool_path = os.path.join(base_dir, 'bot_tool')
        
        if os.path.exists(bot_tool_path) and bot_tool_path not in sys.path:
            sys.path.insert(0, bot_tool_path)
            
        from sms_bot_config import Config
        
        print_info("Checking Twilio credentials...")
        
        if not Config.TWILIO_ACCOUNT_SID:
            print_error("TWILIO_ACCOUNT_SID not configured!")
            return False
        
        if not Config.TWILIO_AUTH_TOKEN:
            print_error("TWILIO_AUTH_TOKEN not configured!")
            return False
        
        if not Config.TWILIO_PHONE_NUMBER:
            print_error("TWILIO_PHONE_NUMBER not configured!")
            return False
        
        if not Config.TARGET_PHONE_NUMBER:
            print_error("TARGET_PHONE_NUMBER not configured!")
            return False
        
        print_success(f"Twilio Account SID: {Config.TWILIO_ACCOUNT_SID[:10]}...")
        print_success(f"Twilio Phone Number: {Config.TWILIO_PHONE_NUMBER}")
        print_success(f"Target Phone Number: {Config.TARGET_PHONE_NUMBER}")
        
        return True
        
    except Exception as e:
        print_error(f"Configuration error: {e}")
        return False


async def test_sms_service():
    """Test SMS service initialization"""
    print_header("STEP 2: TESTING SMS SERVICE")
    
    try:
        from sms_notifier import SMS_NOTIFIER
        
        if not SMS_NOTIFIER.sms_service_available:
            print_error("SMS service not available!")
            return False
        
        print_success("SMS service initialized successfully")
        print_success("Enhanced templates loaded")
        
        status = SMS_NOTIFIER.get_status()
        print_info(f"Service enabled: {status['enabled']}")
        print_info(f"Service available: {status['service_available']}")
        print_info(f"Sent count: {status['sent_count']}")
        
        return True
        
    except Exception as e:
        print_error(f"SMS service error: {e}")
        return False


async def send_test_alert(alert_type: str, alert_data: Dict[str, Any]) -> bool:
    """Send a test alert and return success status"""
    try:
        from sms_notifier import SMS_NOTIFIER
        
        # Clear sent history to allow resending
        SMS_NOTIFIER.clear_sent_history()
        
        success = await SMS_NOTIFIER.send_notification(alert_data)
        
        if success:
            print_success(f"{alert_type} alert sent successfully!")
            return True
        else:
            print_error(f"Failed to send {alert_type} alert")
            return False
            
    except Exception as e:
        print_error(f"Error sending {alert_type} alert: {e}")
        return False


async def test_water_alert():
    """Test water leak alert"""
    print_header("STEP 3: TESTING WATER LEAK ALERT")
    
    alert = {
        "id": f"TEST-WATER-{int(datetime.now().timestamp())}",
        "severity": "CRITICAL",
        "resource": "water",
        "message": "Water leak detected - TEST ALERT",
        "location": "SmartEco Campus - Main Building",
        "flow_rate": 150.5,
        "created_at": datetime.now().isoformat()
    }
    
    print_info("Sending water leak alert...")
    print_info(f"Alert ID: {alert['id']}")
    print_info(f"Location: {alert['location']}")
    print_info(f"Flow Rate: {alert['flow_rate']} L/min")
    
    success = await send_test_alert("WATER LEAK", alert)
    
    if success:
        print("\n" + Colors.CYAN + "Expected SMS Message:" + Colors.END)
        print("-" * 80)
        print("🚨 CRITICAL WATER LEAK ALERT")
        print("━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
        print(f"Location: {alert['location']}")
        print(f"Flow Rate: {alert['flow_rate']} L/min (ABNORMAL)")
        print("━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
        print("⚠️ IMMEDIATE ACTION REQUIRED")
        print("• Check for pipe bursts or leaks")
        print("• Verify all taps are closed")
        print("• Contact maintenance team")
        print("• Potential water wastage detected")
        print("━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
        print("SmartEco Campus Alert System")
        print("-" * 80)
    
    return success


async def test_energy_alert():
    """Test energy spike alert"""
    print_header("STEP 4: TESTING ENERGY SPIKE ALERT")
    
    alert = {
        "id": f"TEST-ENERGY-{int(datetime.now().timestamp())}",
        "severity": "HIGH",
        "resource": "energy",
        "message": "Energy spike detected - TEST ALERT",
        "location": "SmartEco Campus - Building B",
        "consumption": 450.2,
        "expected": 300.0,
        "created_at": datetime.now().isoformat()
    }
    
    print_info("Sending energy spike alert...")
    print_info(f"Alert ID: {alert['id']}")
    print_info(f"Location: {alert['location']}")
    print_info(f"Consumption: {alert['consumption']} kWh")
    print_info(f"Expected: {alert['expected']} kWh")
    
    success = await send_test_alert("ENERGY SPIKE", alert)
    
    if success:
        excess = round(((alert['consumption'] - alert['expected']) / alert['expected']) * 100, 1)
        print("\n" + Colors.CYAN + "Expected SMS Message:" + Colors.END)
        print("-" * 80)
        print("⚡ ENERGY CONSUMPTION ALERT")
        print("━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
        print(f"Location: {alert['location']}")
        print(f"Current: {alert['consumption']} kWh")
        print(f"Expected: {alert['expected']} kWh")
        print(f"Excess: {excess}% above normal")
        print("━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
        print("⚠️ ACTION RECOMMENDED")
        print("• Check AC/HVAC systems")
        print("• Verify lights are off")
        print("• Inspect heavy machinery")
        print("• Reduce unnecessary load")
        print("━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
        print("SmartEco Energy Monitor")
        print("-" * 80)
    
    return success


async def test_waste_alert():
    """Test waste management alert"""
    print_header("STEP 5: TESTING WASTE MANAGEMENT ALERT")
    
    alert = {
        "id": f"TEST-WASTE-{int(datetime.now().timestamp())}",
        "severity": "HIGH",
        "resource": "waste",
        "message": "Waste bin near full - TEST ALERT",
        "location": "SmartEco Campus - Main Building",
        "capacity": 90,
        "created_at": datetime.now().isoformat()
    }
    
    print_info("Sending waste management alert...")
    print_info(f"Alert ID: {alert['id']}")
    print_info(f"Location: {alert['location']}")
    print_info(f"Capacity: {alert['capacity']}%")
    
    success = await send_test_alert("WASTE MANAGEMENT", alert)
    
    if success:
        print("\n" + Colors.CYAN + "Expected SMS Message:" + Colors.END)
        print("-" * 80)
        print("♻️ WASTE MANAGEMENT ALERT")
        print("━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
        print(f"Location: {alert['location']}")
        print(f"Bin Capacity: {alert['capacity']}%")
        print("Status: NEAR FULL")
        print("━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
        print("🗑️ COLLECTION REQUIRED")
        print("• Schedule immediate pickup")
        print("• Prevent overflow")
        print("• Maintain hygiene standards")
        print("• Contact waste management")
        print("━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
        print("SmartEco Waste Monitor")
        print("-" * 80)
    
    return success


async def test_custom_alert():
    """Test custom alert"""
    print_header("STEP 6: TESTING CUSTOM ALERT")
    
    alert = {
        "id": f"TEST-CUSTOM-{int(datetime.now().timestamp())}",
        "severity": "HIGH",
        "resource": "system",
        "message": "🎉 SmartEco Mobile Alert System is WORKING! All systems operational.",
        "location": "SmartEco Campus",
        "created_at": datetime.now().isoformat()
    }
    
    print_info("Sending custom alert...")
    print_info(f"Alert ID: {alert['id']}")
    print_info(f"Message: {alert['message']}")
    
    success = await send_test_alert("CUSTOM", alert)
    
    if success:
        print("\n" + Colors.CYAN + "Expected SMS Message:" + Colors.END)
        print("-" * 80)
        print("🚨 SMARTECO CAMPUS ALERT")
        print("━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
        print(alert['message'])
        print("━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
        print("⚠️ ATTENTION REQUIRED")
        print("Please review and take appropriate action.")
        print("━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
        print("SmartEco Alert System")
        print("-" * 80)
    
    return success


async def verify_phone_numbers():
    """Verify phone numbers are configured correctly"""
    print_header("PHONE NUMBER VERIFICATION")
    
    try:
        # Import config (will use sys.path from prev step)
        from sms_bot_config import Config
        
        print_info(f"Configured phone number: {Config.TARGET_PHONE_NUMBER}")
        
        print("\n" + Colors.YELLOW + "IMPORTANT VERIFICATION STEPS:" + Colors.END)
        print("1. Check that these phone numbers are verified in Twilio console")
        print("2. Go to: https://console.twilio.com/us1/develop/phone-numbers/manage/verified")
        print("3. Ensure the number above is in the verified list")
        print("4. If not verified, add it using the 'Add a new Caller ID' button")
        
        return True
        
    except Exception as e:
        print_error(f"Error verifying phone numbers: {e}")
        return False


async def main():
    """Main test function"""
    print_header("🚀 SMARTECO MOBILE ALERT TESTING SYSTEM 🚀")
    
    print(f"{Colors.BOLD}Testing Time: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}{Colors.END}")
    print(f"{Colors.BOLD}Purpose: Ensure SMS alerts are delivered to mobile phones (via Bot Tool){Colors.END}\n")
    
    # Track results
    results = {
        "config": False,
        "service": False,
        "water": False,
        "energy": False,
        "waste": False,
        "custom": False
    }
    
    # Step 1: Test configuration
    results["config"] = await test_twilio_config()
    if not results["config"]:
        print_error("Configuration test failed! Please check your .env file.")
        print_info("Required variables:")
        print("   - TWILIO_ACCOUNT_SID")
        print("   - TWILIO_AUTH_TOKEN")
        print("   - TWILIO_PHONE_NUMBER")
        print("   - TARGET_PHONE_NUMBER")
        return
    
    # Step 2: Test SMS service
    results["service"] = await test_sms_service()
    if not results["service"]:
        print_error("SMS service test failed!")
        return
    
    # Verify phone numbers
    await verify_phone_numbers()
    
    # Proceed with sending test alerts
    print("\n" + Colors.YELLOW + "⚠️  WARNING: The following tests will send REAL SMS messages!" + Colors.END)
    print(Colors.YELLOW + "This will use your Twilio credits." + Colors.END)
    
    # Step 3-6: Send test alerts
    print_info("\nSending test alerts...")
    print_info("Please wait 5 seconds between each alert to avoid rate limiting...\n")
    
    results["water"] = await test_water_alert()
    await asyncio.sleep(5)
    
    results["energy"] = await test_energy_alert()
    await asyncio.sleep(5)
    
    results["waste"] = await test_waste_alert()
    await asyncio.sleep(5)
    
    results["custom"] = await test_custom_alert()
    
    # Print summary
    print_header("📊 TEST SUMMARY")
    
    total_tests = len(results)
    passed_tests = sum(1 for v in results.values() if v)
    
    print(f"\n{Colors.BOLD}Results:{Colors.END}")
    print(f"   Configuration Test: {'✅ PASSED' if results['config'] else '❌ FAILED'}")
    print(f"   SMS Service Test: {'✅ PASSED' if results['service'] else '❌ FAILED'}")
    print(f"   Water Alert Test: {'✅ PASSED' if results['water'] else '❌ FAILED'}")
    print(f"   Energy Alert Test: {'✅ PASSED' if results['energy'] else '❌ FAILED'}")
    print(f"   Waste Alert Test: {'✅ PASSED' if results['waste'] else '❌ FAILED'}")
    print(f"   Custom Alert Test: {'✅ PASSED' if results['custom'] else '❌ FAILED'}")
    
    print(f"\n{Colors.BOLD}Overall: {passed_tests}/{total_tests} tests passed{Colors.END}")
    
    if passed_tests == total_tests:
        print_header("🎉 ALL TESTS PASSED! 🎉")
        print_success("Your mobile alert system is working perfectly!")
        print_success("You should have received 4 SMS messages on your phone.")
        print("\n" + Colors.CYAN + "Next Steps:" + Colors.END)
        print("1. Check your mobile phone for SMS messages")
        print("2. Verify all 4 alerts were received")
        print("3. Confirm messages are properly formatted")
        print("4. Your SmartEco system is ready for production!")
    else:
        print_header("⚠️  SOME TESTS FAILED")
        print_warning("Please review the errors above and fix any issues.")
        print("\n" + Colors.CYAN + "Troubleshooting:" + Colors.END)
        print("1. Verify phone numbers in Twilio console")
        print("2. Check Twilio account balance")
        print("3. Ensure .env file has correct credentials")
        print("4. Check Twilio logs: https://console.twilio.com/us1/monitor/logs/sms")


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        print("\n\n" + Colors.YELLOW + "Test interrupted by user." + Colors.END)
    except Exception as e:
        print_error(f"Unexpected error: {e}")
        import traceback
        traceback.print_exc()
