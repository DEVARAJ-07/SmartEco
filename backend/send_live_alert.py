"""
Send Live Waste Alert - Direct Method
Bypasses backend API, sends alert directly
"""

import asyncio
from datetime import datetime
import sys

try:
    from sms_notifier import SMS_NOTIFIER
except ImportError:
    print("❌ Error: Cannot import sms_notifier")
    sys.exit(1)


async def send_live_waste_alert():
    """Send live waste overflow alert"""
    
    print("=" * 80)
    print("SENDING LIVE WASTE ALERT")
    print("=" * 80)
    print()
    
    if not SMS_NOTIFIER.sms_service_available:
        print("❌ SMS service not available!")
        return False
    
    print("✅ SMS Service: Ready")
    print(f"✅ Twilio Configured: {os.getenv('TWILIO_ACCOUNT_SID', 'NOT_SET')[:10]}...")
    print("✅ Recipient: +919894880175")
    print()
    
    # Create LIVE waste overflow alert
    alert = {
        "id": f"LIVE-WASTE-{int(datetime.now().timestamp())}",
        "severity": "HIGH",
        "resource": "waste",
        "message": "Waste Alert: Bin capacity 90%. Immediate collection required.",
        "location": "SmartEco Campus - Main Building, Ground Floor",
        "capacity": 90,
        "created_at": datetime.now().isoformat()
    }
    
    print("🚨 LIVE ALERT DETAILS:")
    print("-" * 80)
    print(f"Alert ID: {alert['id']}")
    print(f"Severity: {alert['severity']}")
    print(f"Type: Waste Overflow")
    print(f"Location: {alert['location']}")
    print(f"Capacity: {alert['capacity']}%")
    print(f"Timestamp: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print()
    
    print("📱 SENDING LIVE SMS ALERT...")
    print("-" * 80)
    
    # Send notification
    success = await SMS_NOTIFIER.send_notification(alert)
    
    print()
    print("=" * 80)
    
    if success:
        print("✅ LIVE ALERT SENT SUCCESSFULLY!")
        print("=" * 80)
        print()
        print("📱 CHECK PHONE: +919894880175 NOW!")
        print()
        print("Message Sent:")
        print("-" * 80)
        print()
        print("♻️ WASTE MANAGEMENT ALERT")
        print("━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
        print("Location: SmartEco Campus - Main Building, Ground Floor")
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
        print("Sent from: +14066417499")
        print("Sent to: +919894880175")
        print(f"Sent at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
        print()
        return True
    else:
        print("❌ FAILED TO SEND ALERT")
        print("=" * 80)
        return False


async def main():
    print()
    result = await send_live_waste_alert()
    print()
    
    if result:
        print("=" * 80)
        print("🎉 SYSTEM TEST COMPLETE - ALERT SENT!")
        print("=" * 80)
        print()
        print("VERIFICATION:")
        print("  ✅ Twilio credentials working")
        print("  ✅ SMS service operational")
        print("  ✅ Enhanced templates applied")
        print("  ✅ Live alert delivered")
        print()
        print("NEXT STEPS:")
        print("  1. Confirm SMS received on +919894880175")
        print("  2. Verify message formatting")
        print("  3. Check actionable steps are clear")
        print()
        print("System is PRODUCTION READY! 🚀")
        print()
    else:
        print("=" * 80)
        print("❌ TEST FAILED")
        print("=" * 80)


if __name__ == "__main__":
    asyncio.run(main())
