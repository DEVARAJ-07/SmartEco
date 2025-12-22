"""
Update Twilio Credentials in bot_tool/.env
This script helps you configure your Twilio credentials
"""

import os

# Your credentials
ACCOUNT_SID = os.getenv("TWILIO_ACCOUNT_SID", "your_account_sid_here")
AUTH_TOKEN = input("Enter your Twilio Auth Token: ").strip()

# Configuration
env_content = f"""# Twilio SMS Service Configuration
# SmartEco Alert System

# Twilio Credentials (from https://console.twilio.com/)
TWILIO_ACCOUNT_SID={ACCOUNT_SID}
TWILIO_AUTH_TOKEN={AUTH_TOKEN}
TWILIO_PHONE_NUMBER=+14066417499

# Recipient Configuration
TARGET_PHONE_NUMBERS=+919894880175

# SMS Settings
MAX_SMS_PER_HOUR=10
SMS_RETRY_ATTEMPTS=3
SMS_NOTIFICATIONS_ENABLED=true
"""

# Write to file
env_file = os.path.join(os.path.dirname(__file__), 'bot_tool', '.env')

try:
    with open(env_file, 'w') as f:
        f.write(env_content)
    
    print()
    print("=" * 80)
    print("✅ SUCCESS! Twilio credentials configured!")
    print("=" * 80)
    print()
    print("Configuration saved to: bot_tool/.env")
    print()
    print("📋 CONFIGURED:")
    print(f"   Account SID: {ACCOUNT_SID}")
    print(f"   Auth Token: {AUTH_TOKEN[:10]}... (hidden)")
    print(f"   Twilio Phone: +14066417499")
    print(f"   Recipient: +919894880175")
    print()
    print("🧪 NEXT STEP: Test the configuration")
    print()
    print("   python test_single_recipient.py")
    print()
    print("=" * 80)
    
except Exception as e:
    print(f"❌ Error: {e}")
    print()
    print("Please manually edit: bot_tool/.env")
    print()
    print("Add these lines:")
    print(f"TWILIO_ACCOUNT_SID={ACCOUNT_SID}")
    print(f"TWILIO_AUTH_TOKEN={AUTH_TOKEN}")
    print("TWILIO_PHONE_NUMBER=+14066417499")
    print("TARGET_PHONE_NUMBERS=+919894880175")
