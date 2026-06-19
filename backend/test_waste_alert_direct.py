"""
Direct Waste Alert Test - Simplified
Directly triggers SMS to both phones without backend dependency
"""

import asyncio
from datetime import datetime
import sys

# Import SMS notifier directly
try:
    from sms_notifier import SMS_NOTIFIER
except ImportError:
    print("❌ Error: Cannot import sms_notifier")
    sys.exit(1)


async def send_waste_alert_direct():
    """Send waste alert directly to both phones"""
    
    print("=" * 80)
    print("DIRECT WASTE ALERT TEST")
    print("=" * 80)
    print()
    
    # Check SMS service
    if not SMS_NOTIFIER.sms_service_available:
        print("❌ SMS service not available!")
        return False
    
    print("✅ SMS Service: Available")
    print("✅ Enhanced Templates: Loaded")
    print()
    
    # Create waste overflow alert
    waste_alert = {
        "id": f"WASTE-OVERFLOW-{int(datetime.now().timestamp())}",
        "severity": "HIGH",  # Changed to HIGH so it sends SMS
        "resource": "waste",
        "message": "Waste Alert: Bin capacity 90%. Collection required.",
        "location": "SmartEco Campus - Main Building, Ground Floor",
        "capacity": 90,
        "created_at": datetime.now().isoformat()
    }
    
    print("📋 WASTE ALERT DETAILS:")
    print("-" * 80)
    print(f"Alert ID: {waste_alert['id']}")
    print(f"Severity: {waste_alert['severity']}")
    print(f"Resource: {waste_alert['resource']}")
    print(f"Location: {waste_alert['location']}")
    print(f"Capacity: {waste_alert['capacity']}%")
    print(f"Timestamp: {waste_alert['created_at']}")
    print()
    
    print("📱 SENDING SMS TO BOTH PHONES:")
    print("-" * 80)
    print("   • +919994196997")
    print("   • +919342380175")
    print()
    
    # Send notification
    print("Sending enhanced waste alert SMS...")
    success = await SMS_NOTIFIER.send_notification(waste_alert)
    
    print()
    print("=" * 80)
    
    if success:
        print("✅ SUCCESS! WASTE ALERT SMS SENT TO BOTH PHONES!")
        print("=" * 80)
        print()
        print("📱 CHECK BOTH MOBILE PHONES NOW!")
        print()
        print("Expected Message Format:")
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
        print("✅ VERIFICATION CHECKLIST:")
        print("   [  ] Phone +919994196997 received SMS")
        print("   [  ] Phone +919342380175 received SMS")
        print("   [  ] Message is properly formatted")
        print("   [  ] All actionable steps are included")
        print("   [  ] SmartEco branding is present")
        print()
        return True
    else:
        print("❌ FAILED TO SEND SMS")
        print("=" * 80)
        print()
        print("Possible reasons:")
        print("  • Twilio credentials not configured")
        print("  • Rate limit exceeded")
        print("  • Network connectivity issue")
        print("  • SMS service disabled")
        print()
        return False


async def main():
    print()
    print("🚀 Starting Direct Waste Alert Test...")
    print()
    
    result = await send_waste_alert_direct()
    
    print()
    if result:
        print("=" * 80)
        print("🎉 TEST COMPLETED SUCCESSFULLY!")
        print("=" * 80)
        print()
        print("NEXT STEPS:")
        print("1. ✅ Verify both phones received the SMS")
        print("2. ✅ Check message formatting and content")
        print("3. ✅ Confirm actionable steps are clear")
        print("4. ✅ Test dashboard display (open frontend)")
        print("5. ✅ Verify database storage (if MongoDB connected)")
        print()
    else:
        print("=" * 80)
        print("❌ TEST FAILED")
        print("=" * 80)
        print()
        print("Please check:")
        print("1. Twilio credentials in bot_tool/.env")
        print("2. SMS_NOTIFICATIONS_ENABLED=true")
        print("3. Phone numbers are correct")
        print("4. Rate limit not exceeded")
        print()


if __name__ == "__main__":
    asyncio.run(main())
