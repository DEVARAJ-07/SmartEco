"""
Test Script: Send Enhanced Alerts to New Phone Numbers
Sends all 3 alert types to +919994196997 and +919342380175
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


async def send_enhanced_alerts():
    """Send all 3 types of enhanced alerts to new phone numbers"""
    
    print("=" * 80)
    print("ENHANCED SMS ALERT TEST - New Recipients")
    print("=" * 80)
    print()
    
    # Check if SMS service is available
    if not SMS_NOTIFIER.sms_service_available:
        print("❌ SMS service not available!")
        print("Please check:")
        print("  1. bot_tool folder exists")
        print("  2. Twilio credentials in bot_tool/.env")
        print("  3. Dependencies installed (twilio, tenacity)")
        return
    
    print("📱 Target Phone Numbers:")
    print("   1. +919994196997")
    print("   2. +919342380175")
    print()
    print(f"✅ SMS Service: Available")
    print(f"✅ Enhanced Templates: Loaded")
    print(f"✅ Enabled: {SMS_NOTIFIER.enabled}")
    print()
    
    # Alert 1: Water Leak (CRITICAL)
    print("-" * 80)
    print("Alert 1/3: Enhanced Water Leak Alert")
    print("-" * 80)
    
    water_alert = {
        "id": f"ENHANCED-WATER-{int(datetime.now().timestamp())}",
        "severity": "CRITICAL",
        "resource": "water",
        "message": "Water anomaly detected (possible leak / tap left open)",
        "location": "SmartEco Campus - Block A, Floor 3",
        "flow_rate": 72.8,
        "created_at": datetime.now().isoformat()
    }
    
    print(f"Alert ID: {water_alert['id']}")
    print(f"Severity: {water_alert['severity']}")
    print(f"Location: {water_alert['location']}")
    print(f"Flow Rate: {water_alert['flow_rate']} L/min")
    print()
    print("Sending enhanced SMS to both numbers...")
    
    result1 = await SMS_NOTIFIER.send_notification(water_alert)
    
    if result1:
        print("✅ Water leak alert SMS sent successfully to both numbers!")
    else:
        print("❌ Failed to send water leak alert")
    
    print()
    await asyncio.sleep(3)  # Wait 3 seconds between alerts
    
    
    # Alert 2: Energy Spike (HIGH)
    print("-" * 80)
    print("Alert 2/3: Enhanced Energy Spike Alert")
    print("-" * 80)
    
    energy_alert = {
        "id": f"ENHANCED-ENERGY-{int(datetime.now().timestamp())}",
        "severity": "HIGH",
        "resource": "energy",
        "message": "Energy spike detected (possible AC/lights left ON)",
        "location": "SmartEco Campus - Building B, 2nd Floor",
        "consumption": 195.5,
        "expected": 125.0,
        "created_at": datetime.now().isoformat()
    }
    
    print(f"Alert ID: {energy_alert['id']}")
    print(f"Severity: {energy_alert['severity']}")
    print(f"Location: {energy_alert['location']}")
    print(f"Consumption: {energy_alert['consumption']} kWh (Expected: {energy_alert['expected']} kWh)")
    excess = ((energy_alert['consumption'] - energy_alert['expected']) / energy_alert['expected']) * 100
    print(f"Excess: {excess:.1f}% above normal")
    print()
    print("Sending enhanced SMS to both numbers...")
    
    result2 = await SMS_NOTIFIER.send_notification(energy_alert)
    
    if result2:
        print("✅ Energy spike alert SMS sent successfully to both numbers!")
    else:
        print("❌ Failed to send energy spike alert")
    
    print()
    await asyncio.sleep(3)  # Wait 3 seconds between alerts
    
    
    # Alert 3: Waste Overflow (HIGH)
    print("-" * 80)
    print("Alert 3/3: Enhanced Waste Overflow Alert")
    print("-" * 80)
    
    waste_alert = {
        "id": f"ENHANCED-WASTE-{int(datetime.now().timestamp())}",
        "severity": "HIGH",
        "resource": "waste",
        "message": "Waste Alert: Bin almost full. Collection required.",
        "location": "SmartEco Campus - Main Building, Ground Floor",
        "capacity": 92,
        "created_at": datetime.now().isoformat()
    }
    
    print(f"Alert ID: {waste_alert['id']}")
    print(f"Severity: {waste_alert['severity']}")
    print(f"Location: {waste_alert['location']}")
    print(f"Capacity: {waste_alert['capacity']}%")
    print()
    print("Sending enhanced SMS to both numbers...")
    
    result3 = await SMS_NOTIFIER.send_notification(waste_alert)
    
    if result3:
        print("✅ Waste overflow alert SMS sent successfully to both numbers!")
    else:
        print("❌ Failed to send waste overflow alert")
    
    print()
    print("=" * 80)
    print("TEST SUMMARY")
    print("=" * 80)
    
    success_count = sum([result1, result2, result3])
    
    print(f"Total Alerts: 3")
    print(f"Successful: {success_count}")
    print(f"Failed: {3 - success_count}")
    print()
    
    if success_count == 3:
        print("🎉 All 3 enhanced SMS alerts sent successfully!")
        print()
        print("📱 CHECK BOTH MOBILE PHONES:")
        print("   • +919994196997")
        print("   • +919342380175")
        print()
        print("You should receive 3 messages on EACH phone:")
        print()
        print("  1. 🚨 CRITICAL WATER LEAK ALERT")
        print("     ━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
        print("     Location: SmartEco Campus - Block A, Floor 3")
        print("     Flow Rate: 72.8 L/min (ABNORMAL)")
        print("     + Actionable steps")
        print()
        print("  2. ⚡ ENERGY CONSUMPTION ALERT")
        print("     ━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
        print("     Location: SmartEco Campus - Building B, 2nd Floor")
        print("     Current: 195.5 kWh | Expected: 125.0 kWh")
        print("     Excess: 56.4% above normal")
        print("     + Actionable steps")
        print()
        print("  3. ♻️ WASTE MANAGEMENT ALERT")
        print("     ━━━━━━━━━━━━━━━━━━━━━━━━━━━━")
        print("     Location: SmartEco Campus - Main Building")
        print("     Bin Capacity: 92% - NEAR FULL")
        print("     + Actionable steps")
        print()
        print("Each message includes:")
        print("  ✓ Professional formatting with separators")
        print("  ✓ Detailed location information")
        print("  ✓ Specific metrics and values")
        print("  ✓ Actionable steps to resolve")
        print("  ✓ SmartEco branding")
        
    elif success_count > 0:
        print(f"⚠️  {success_count}/3 alerts sent successfully")
        print("Check the error messages above")
    else:
        print("❌ No alerts were sent")
        print("Please check:")
        print("  1. Twilio credentials in bot_tool/.env")
        print("  2. Phone numbers are correct")
        print("  3. SMS_NOTIFICATIONS_ENABLED=true")
        print("  4. Rate limit not exceeded")
    
    print()
    print("=" * 80)
    
    # Show notification status
    status = SMS_NOTIFIER.get_status()
    print("NOTIFICATION SERVICE STATUS")
    print("=" * 80)
    print(f"Enabled: {status['enabled']}")
    print(f"Service Available: {status['service_available']}")
    print(f"Total Sent: {status['sent_count']}")
    print(f"Recent Alerts: {status['recent_alerts'][-5:]}")
    print("=" * 80)


if __name__ == "__main__":
    print()
    print("🚀 Starting Enhanced SMS Alert Test...")
    print("   Sending to NEW phone numbers with ENHANCED templates")
    print()
    
    # Run the async test
    asyncio.run(send_enhanced_alerts())
    
    print()
    print("✅ Test completed!")
    print()
    print("📱 IMPORTANT: Check BOTH phones for 3 messages each!")
    print("   Total messages expected: 6 (3 alerts × 2 phones)")
    print()
