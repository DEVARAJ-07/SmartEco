"""
Twilio Configuration Diagnostic
Checks Twilio setup and provides guidance
"""

import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

print("=" * 80)
print("TWILIO CONFIGURATION DIAGNOSTIC")
print("=" * 80)
print()

# Check environment variables
print("📋 ENVIRONMENT VARIABLES:")
print("-" * 80)

twilio_sid = os.getenv("TWILIO_ACCOUNT_SID")
twilio_token = os.getenv("TWILIO_AUTH_TOKEN")
twilio_phone = os.getenv("TWILIO_PHONE_NUMBER")
target_phones = os.getenv("TARGET_PHONE_NUMBERS")

if twilio_sid:
    print(f"✅ TWILIO_ACCOUNT_SID: {twilio_sid[:10]}... (found)")
else:
    print("❌ TWILIO_ACCOUNT_SID: Not set")

if twilio_token:
    print(f"✅ TWILIO_AUTH_TOKEN: {twilio_token[:10]}... (found)")
else:
    print("❌ TWILIO_AUTH_TOKEN: Not set")

if twilio_phone:
    print(f"✅ TWILIO_PHONE_NUMBER: {twilio_phone}")
else:
    print(f"⚠️  TWILIO_PHONE_NUMBER: Not set (using default: +14066417499)")

if target_phones:
    print(f"✅ TARGET_PHONE_NUMBERS: {target_phones}")
else:
    print(f"⚠️  TARGET_PHONE_NUMBERS: Not set (using default: +919894880175)")

print()

# Check bot_tool .env
bot_tool_env = os.path.join(os.path.dirname(__file__), 'bot_tool', '.env')
if os.path.exists(bot_tool_env):
    print(f"✅ bot_tool/.env file exists")
else:
    print(f"❌ bot_tool/.env file NOT FOUND")

print()
print("=" * 80)
print("CONFIGURATION SUMMARY")
print("=" * 80)
print()

all_configured = all([twilio_sid, twilio_token])

if all_configured:
    print("✅ Twilio credentials are configured")
    print()
    print("📱 CURRENT SETUP:")
    print(f"   Sender: {twilio_phone or '+14066417499'}")
    print(f"   Recipient: {target_phones or '+919894880175'}")
    print()
    print("⚠️  IMPORTANT: Phone number must be verified in Twilio")
    print()
    print("VERIFICATION STEPS:")
    print("1. Go to: https://console.twilio.com/us1/develop/phone-numbers/manage/verified")
    print("2. Check if +919894880175 is in the verified list")
    print("3. If not, click 'Add a new Caller ID' and verify it")
    print()
    print("ALTERNATIVE: Upgrade to paid Twilio account")
    print("   - Paid accounts can send to any number")
    print("   - No verification required")
    print()
else:
    print("❌ Twilio credentials NOT configured")
    print()
    print("SETUP REQUIRED:")
    print("1. Create/edit bot_tool/.env file")
    print("2. Add your Twilio credentials:")
    print()
    print("   TWILIO_ACCOUNT_SID=your_account_sid")
    print("   TWILIO_AUTH_TOKEN=your_auth_token")
    print("   TWILIO_PHONE_NUMBER=+14066417499")
    print("   TARGET_PHONE_NUMBERS=+919894880175")
    print()
    print("3. Get credentials from: https://console.twilio.com/")
    print()

print("=" * 80)
