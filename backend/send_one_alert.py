
import asyncio
from datetime import datetime
from sms_notifier import SMS_NOTIFIER

async def send_one_alert():
    print("🚀 Sending single test alert...")
    
    alert = {
        "id": f"TEST-SINGLE-{int(datetime.now().timestamp())}",
        "severity": "HIGH",
        "resource": "system",
        "message": "✅ Manual Test: The software is working correctly. This is your requested single alert.",
        "location": "SmartEco Command Center",
        "created_at": datetime.now().isoformat()
    }
    
    success = await SMS_NOTIFIER.send_notification(alert)
    
    if success:
        print("✅ Alert sent successfully!")
        print(f"Message: {alert['message']}")
    else:
        print("❌ Failed to send alert.")

if __name__ == "__main__":
    asyncio.run(send_one_alert())
