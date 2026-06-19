# Quick Setup Guide - Twilio SMS Configuration

## ✅ You've Already Registered!

Great! Now we just need to ensure your Twilio credentials are properly configured.

---

## 📝 Step 1: Update bot_tool/.env File

The file `bot_tool/.env` already exists. You need to add your Twilio credentials to it.

### Location:
```
c:\Users\vetri\OneDrive\Documents\SmartEco\smarteco\backend\bot_tool\.env
```

### Required Content:
```env
# Twilio Credentials (from https://console.twilio.com/)
TWILIO_ACCOUNT_SID=your_actual_account_sid_here
TWILIO_AUTH_TOKEN=your_actual_auth_token_here
TWILIO_PHONE_NUMBER=+14066417499
TARGET_PHONE_NUMBERS=+919894880175

# SMS Configuration
MAX_SMS_PER_HOUR=10
SMS_NOTIFICATIONS_ENABLED=true
```

---

## 🔑 Step 2: Get Your Twilio Credentials

1. **Go to Twilio Console**: https://console.twilio.com/
2. **Find Your Credentials** (on the main dashboard):
   - **Account SID**: Starts with "AC..." (copy this)
   - **Auth Token**: Click "Show" to reveal (copy this)

3. **Replace in .env file**:
   - Replace `your_actual_account_sid_here` with your Account SID
   - Replace `your_actual_auth_token_here` with your Auth Token

---

## 📱 Step 3: Verify Phone Number Status

Since you mentioned you've already registered:

1. **Check Verified Numbers**:
   - Go to: https://console.twilio.com/us1/develop/phone-numbers/manage/verified
   - Confirm **+919894880175** is in the list
   - Status should be "Verified"

2. **Check Twilio Phone Number**:
   - Go to: https://console.twilio.com/us1/develop/phone-numbers/manage/active
   - Confirm **+14066417499** is active
   - Or use whichever number you have

---

## 🧪 Step 4: Test After Configuration

Once you've updated the `.env` file:

```bash
# Test the configuration
python test_single_recipient.py
```

**Expected Result**:
- ✅ SMS sent successfully
- ✅ Phone +919894880175 receives message
- ✅ Professional formatting
- ✅ Sent from +14066417499

---

## 📋 Example .env File

Here's what your `bot_tool/.env` should look like (with your actual values):

```env
# Twilio Credentials
TWILIO_ACCOUNT_SID=AC1234567890abcdef1234567890abcd
TWILIO_AUTH_TOKEN=your_32_character_auth_token_here
TWILIO_PHONE_NUMBER=+14066417499
TARGET_PHONE_NUMBERS=+919894880175

# SMS Configuration  
MAX_SMS_PER_HOUR=10
SMS_NOTIFICATIONS_ENABLED=true
```

---

## ✅ Verification Checklist

- [ ] Opened `bot_tool/.env` file
- [ ] Added TWILIO_ACCOUNT_SID (starts with AC...)
- [ ] Added TWILIO_AUTH_TOKEN (32 characters)
- [ ] Set TWILIO_PHONE_NUMBER=+14066417499
- [ ] Set TARGET_PHONE_NUMBERS=+919894880175
- [ ] Saved the file
- [ ] Ran `python test_single_recipient.py`
- [ ] Received SMS on +919894880175

---

## 🎯 Quick Commands

```bash
# 1. Navigate to backend
cd c:\Users\vetri\OneDrive\Documents\SmartEco\smarteco\backend

# 2. Check current configuration
python check_twilio_config.py

# 3. Test SMS (after updating .env)
python test_single_recipient.py
```

---

## 💡 Troubleshooting

### Issue: Still getting "unverified number" error
**Solution**: 
- Double-check phone number is verified in Twilio console
- Ensure it's exactly: +919894880175 (with + and country code)

### Issue: "Invalid credentials" error
**Solution**:
- Verify Account SID and Auth Token are correct
- No extra spaces or quotes in .env file
- Credentials from: https://console.twilio.com/

### Issue: "Phone number not found" error
**Solution**:
- Check if +14066417499 is your active Twilio number
- If different, update TWILIO_PHONE_NUMBER in .env

---

## 🚀 Once Working

After successful test, your system will automatically:
- ✅ Send SMS for all CRITICAL/HIGH alerts
- ✅ Use professional enhanced templates
- ✅ Deliver to +919894880175
- ✅ Track delivery status
- ✅ Respect rate limits (10 SMS/hour)

---

**Next Step**: Update `bot_tool/.env` with your Twilio credentials and test!
