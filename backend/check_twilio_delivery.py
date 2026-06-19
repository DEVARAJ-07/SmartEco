"""
Check Twilio Message Delivery Status
Uses Twilio API to check recent message delivery
"""

from twilio.rest import Client
import os
from dotenv import load_dotenv

# Load bot_tool .env
env_path = os.path.join(os.path.dirname(__file__), 'bot_tool', '.env')
load_dotenv(env_path)

# Get credentials
account_sid = os.getenv('TWILIO_ACCOUNT_SID')
auth_token = os.getenv('TWILIO_AUTH_TOKEN')
twilio_phone = os.getenv('TWILIO_PHONE_NUMBER')

print("=" * 80)
print("TWILIO MESSAGE DELIVERY CHECK")
print("=" * 80)
print()

if not account_sid or not auth_token:
    print("❌ Twilio credentials not found!")
    print("Check bot_tool/.env file")
    exit(1)

print(f"✅ Account SID: {account_sid[:10]}...")
print(f"✅ Twilio Phone: {twilio_phone}")
print()

try:
    # Initialize Twilio client
    client = Client(account_sid, auth_token)
    
    # Get recent messages (last 20)
    print("📱 Fetching recent messages...")
    messages = client.messages.list(limit=20)
    
    print(f"Found {len(messages)} recent messages")
    print()
    print("=" * 80)
    print("RECENT MESSAGES")
    print("=" * 80)
    print()
    
    for i, msg in enumerate(messages, 1):
        print(f"Message {i}:")
        print(f"  SID: {msg.sid}")
        print(f"  From: {msg.from_}")
        print(f"  To: {msg.to}")
        print(f"  Status: {msg.status}")
        print(f"  Date: {msg.date_created}")
        print(f"  Error Code: {msg.error_code if msg.error_code else 'None'}")
        print(f"  Error Message: {msg.error_message if msg.error_message else 'None'}")
        
        # Show body preview
        if msg.body:
            preview = msg.body[:100] + "..." if len(msg.body) > 100 else msg.body
            print(f"  Body: {preview}")
        
        print()
        
        # Detailed status explanation
        if msg.status == 'delivered':
            print(f"  ✅ Message delivered successfully!")
        elif msg.status == 'sent':
            print(f"  ⏳ Message sent, waiting for delivery confirmation")
        elif msg.status == 'queued':
            print(f"  ⏳ Message queued for sending")
        elif msg.status == 'failed':
            print(f"  ❌ Message failed to send")
        elif msg.status == 'undelivered':
            print(f"  ❌ Message undelivered")
        
        print("-" * 80)
        print()
    
    # Check for messages to our target number
    target_number = "+919894880175"
    target_messages = [m for m in messages if m.to == target_number]
    
    print("=" * 80)
    print(f"MESSAGES TO {target_number}")
    print("=" * 80)
    print()
    
    if target_messages:
        print(f"Found {len(target_messages)} message(s) to {target_number}")
        print()
        
        latest = target_messages[0]
        print("Latest Message:")
        print(f"  Status: {latest.status}")
        print(f"  Date: {latest.date_created}")
        print(f"  Error: {latest.error_message if latest.error_message else 'None'}")
        print()
        
        if latest.status == 'undelivered' or latest.status == 'failed':
            print("❌ ISSUE FOUND:")
            print(f"   Error Code: {latest.error_code}")
            print(f"   Error Message: {latest.error_message}")
            print()
            print("POSSIBLE CAUSES:")
            print("  1. Phone number not verified in Twilio")
            print("  2. Invalid phone number format")
            print("  3. Carrier blocking messages")
            print("  4. Phone turned off or no signal")
            print()
        elif latest.status == 'delivered':
            print("✅ Message delivered successfully!")
            print("   Check your phone - it should be there")
            print("   Check spam/junk folder")
            print()
        elif latest.status == 'sent':
            print("⏳ Message sent, waiting for carrier delivery")
            print("   Should arrive within 1-2 minutes")
            print()
    else:
        print(f"❌ No messages found to {target_number}")
        print()
        print("This means:")
        print("  1. Messages are being sent to a different number")
        print("  2. Or there's a configuration issue")
        print()
    
except Exception as e:
    print(f"❌ Error checking Twilio: {e}")
    print()
    print("Possible issues:")
    print("  1. Invalid Twilio credentials")
    print("  2. Network connectivity problem")
    print("  3. Twilio API issue")

print()
print("=" * 80)
print("NEXT STEPS")
print("=" * 80)
print()
print("If message status is 'undelivered' or 'failed':")
print("  1. Double-check phone number is verified in Twilio")
print("  2. Go to: https://console.twilio.com/us1/develop/phone-numbers/manage/verified")
print("  3. Ensure +919894880175 shows as 'Verified'")
print()
print("If message status is 'delivered':")
print("  1. Check phone for SMS")
print("  2. Check spam/junk folder")
print("  3. Ensure phone has signal")
print()
print("If no messages found:")
print("  1. Check configuration in bot_tool/.env")
print("  2. Verify TARGET_PHONE_NUMBERS=+919894880175")
print()
