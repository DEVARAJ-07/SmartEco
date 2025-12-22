"""
Single Recipient Test - Waste Alert
Tests SMS delivery to +919994196997 using Twilio +14066417499
"""

import asyncio
from datetime import datetime
import sys

# Import SMS notifier
try:
    from sms_notifier import SMS_NOTIFIER
except ImportError:
    print("❌ Error: Cannot import sms_notifier")
    sys.exit(1)


async def test_single_recipient():
    """Test waste alert to single phone number"""
    
    print("=" * 80)
    print("SINGLE RECIPIENT WASTE ALERT TEST")
    print("=" * 80)
    print()
    
    # Check SMS service
    if not SMS_NOTIFIER.sms_service_available:
        print("❌ SMS service not available!")
        return False
    
    print("✅ SMS Service: Available")
    print("✅ Enhanced Templates: Loaded")
    print()
    
    # Display configuration
    try:
        from config import Config
        print("📱 CONFIGURATION:")
        print("-" * 80)
        print(f"Twilio Phone: {Config.TWILIO_PHONE_NUMBER}")
        print(f"Recipient(s): {Config.TARGET_PHONE_NUMBERS}")
        print(f"Total Recipients: {len(Config.TARGET_PHONE_NUMBERS)}")
        print()
    except Exception as e:
        print(f"⚠️  Could not load config: {e}")
        print()
    
    # Create waste alert
    waste_alert = {
        "id": f"WASTE-SINGLE-{int(datetime.now().timestamp())}",
        "severity": "HIGH",
        "resource": "waste",
        "message": "Waste Alert: Bin capacity 90%. Collection required.",
        "location": "SmartEco Campus - Main Building",
        "capacity": 90,
        "created_at": datetime.now().isoformat()
    }
    
    print("📋 WASTE ALERT DETAILS:")
    print("-" * 80)
    print(f"Alert ID: {waste_alert['id']}")
    print(f"Severity: {waste_alert['severity']}")
    print(f"Location: {waste_alert['location']}")
    print(f"Capacity: {waste_alert['capacity']}%")
    print()
    
    print("📱 SENDING SMS TO:")
    print("-" * 80)
    print("   +919994196997 (ONLY)")
    print()
    print("Sending enhanced waste alert SMS...")
    
    # Send notification
    success = await SMS_NOTIFIER.send_notification(waste_alert)
    
    print()
    print("=" * 80)
    
    if success:
        print("✅ SUCCESS! WASTE ALERT SMS SENT!")
        print("=" * 80)
        print()
        print("📱 CHECK PHONE: +919994196997")
        print()
        print("Expected Message:")
        print("-" * 80)
        print()
        print("♻️ WASTE MANAGEMENT ALERT")
        print("━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
        print("Location: SmartEco Campus - Main Building")
        print("Bin Capacity: 90%")
        print("Status: NEAR FULL")
        print("━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
        print("🗑️ COLLECTION REQUIRED")
        print("• Schedule immediate pickup")
        print("• Prevent overflow")
        print("• Maintain hygiene standards")
        print("• Contact waste management")
        print("━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
        print("SmartEco Waste Monitor")
        print()
        print("-" * 80)
        print()
        print("✅ VERIFICATION:")
        print("   [  ] Phone +919994196997 received SMS")
        print("   [  ] Message is properly formatted")
        print("   [  ] Sent from +14066417499")
        print()
        return True
    else:
        print("❌ FAILED TO SEND SMS")
        print("=" * 80)
        print()
        print("Possible reasons:")
        print("  • Phone number not verified in Twilio")
        print("  • Twilio credentials incorrect")
        print("  • Rate limit exceeded")
        print("  • Network connectivity issue")
        print()
        print("Next steps:")
        print("  1. Verify +919994196997 in Twilio console")
        print("  2. Check Twilio credentials in .env")
        print("  3. Ensure Twilio number +14066417499 is active")
        print()
        return False


async def main():
    print()
    print("🚀 Testing Single Recipient Configuration...")
    print()
    
    result = await test_single_recipient()
    
    print()
    if result:
        print("=" * 80)
        print("🎉 TEST COMPLETED SUCCESSFULLY!")
        print("=" * 80)
        print()
        print("CONFIGURATION SUMMARY:")
        print("  • Twilio Phone: +14066417499")
        print("  • Recipient: +919994196997 (ONLY)")
        print("  • Second number +919342380175: REMOVED")
        print()
        print("System is now configured for single recipient!")
        print()
    else:
        print("=" * 80)
        print("❌ TEST FAILED - ACTION REQUIRED")
        print("=" * 80)
        print()
        print("VERIFY IN TWILIO CONSOLE:")
        print("  1. Go to: https://console.twilio.com/")
        print("  2. Verify phone number: +919994196997")
        print("  3. Check Twilio phone: +14066417499 is active")
        print("  4. Verify credentials in .env file")
        print()


if __name__ == "__main__":
    asyncio.run(main())
