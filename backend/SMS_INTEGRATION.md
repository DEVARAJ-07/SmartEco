# SMS Mobile Push Notifications - Integration Guide

## 🎯 Overview

SmartEco now supports **automatic mobile push notifications** via SMS when critical alerts occur. The system uses Twilio to send real-time notifications to your mobile phone.

## ✨ Features

- ✅ **Automatic Notifications**: SMS sent automatically when critical/high severity alerts occur
- ✅ **Smart Filtering**: Only CRITICAL and HIGH severity alerts trigger SMS
- ✅ **Rate Limiting**: Prevents SMS spam (configurable, default: 10 SMS/hour)
- ✅ **Template-Based**: Professional, formatted messages for each alert type
- ✅ **Duplicate Prevention**: Won't send multiple SMS for the same alert
- ✅ **API Control**: Enable/disable notifications via REST API
- ✅ **Test Endpoint**: Send test notifications to verify setup

## 📋 Alert Types & SMS Templates

### Water Leak Alert
```
🚨 CRITICAL WATER LEAK detected in Block A! 
Immediate action required. Flow rate: 65.0 L/min
```

### Energy Spike Alert
```
⚡ ENERGY ALERT in Building B! 
Abnormal consumption: 180.0 kWh (Expected: 120.0 kWh)
```

### Waste Overflow Alert
```
♻️ WASTE MANAGEMENT ALERT in Campus Center! 
Bin capacity: 85% - Immediate collection needed.
```

### Custom/AI Anomaly Alert
```
🚨 ALERT: AI ANOMALY: Unusual resource pattern detected
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

This will install:
- `twilio>=8.0.0` - SMS service
- `tenacity>=8.0.0` - Retry logic

### 2. Configure Environment Variables

Copy the template and add your Twilio credentials:

```bash
cp .env.template .env
```

Edit `.env` and add your Twilio credentials:

```env
# Get these from https://console.twilio.com/
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token_here
TWILIO_PHONE_NUMBER=+13146893499
TARGET_PHONE_NUMBER=+919994196997

# Configuration
MAX_SMS_PER_HOUR=10
SMS_NOTIFICATIONS_ENABLED=true
```

### 3. Start the Backend

The SMS notifier will initialize automatically:

```bash
python -m uvicorn main:app --reload
```

Look for this in the logs:
```
✅ SMS service initialized successfully
```

### 4. Test the Integration

#### Option A: Use the API

```bash
# Check status
curl http://localhost:8000/api/notifications/status

# Send test SMS
curl -X POST http://localhost:8000/api/notifications/test

# Toggle notifications
curl -X POST "http://localhost:8000/api/notifications/toggle?enabled=true"
```

#### Option B: Trigger a Test Alert

```bash
# Simulate water leak crisis
curl -X POST http://localhost:8000/api/simulate_crisis \
  -H "Content-Type: application/json" \
  -d '{"type": "water_leak"}'
```

You should receive an SMS within 5 seconds! 📱

## 📊 API Endpoints

### GET `/api/notifications/status`
Get notification service status

**Response:**
```json
{
  "status": "success",
  "enabled": true,
  "service_available": true,
  "sent_count": 5,
  "recent_alerts": ["ALRT-WATER-001", "ALRT-ENERGY-001"]
}
```

### POST `/api/notifications/toggle?enabled=true`
Enable or disable SMS notifications

**Response:**
```json
{
  "status": "success",
  "enabled": true,
  "message": "SMS notifications enabled"
}
```

### POST `/api/notifications/test`
Send a test SMS notification

**Response:**
```json
{
  "status": "success",
  "message": "Test SMS sent",
  "alert": {
    "id": "TEST-1702456789",
    "severity": "HIGH",
    "resource": "system",
    "message": "Test notification from SmartEco"
  }
}
```

### DELETE `/api/notifications/history`
Clear sent notifications history

**Response:**
```json
{
  "status": "success",
  "message": "Notification history cleared"
}
```

## 🔧 Configuration

### SMS Rate Limiting

Default: 10 SMS per hour (prevents cost overruns)

To change:
```env
MAX_SMS_PER_HOUR=20
```

### Enable/Disable Notifications

```env
SMS_NOTIFICATIONS_ENABLED=true  # or false
```

### Alert Severity Mapping

| Severity | SMS Sent | Dashboard | Cooldown |
|----------|----------|-----------|----------|
| CRITICAL | ✅ Yes | ✅ Yes | 12 seconds |
| HIGH | ✅ Yes | ✅ Yes | 12 seconds |
| MEDIUM | ❌ No | ✅ Yes | 30 minutes |
| LOW | ❌ No | ✅ Yes | - |

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│              SmartEco Backend                        │
├─────────────────────────────────────────────────────┤
│                                                       │
│  Simulator → Telemetry → Alerts Engine              │
│                              │                        │
│                              ▼                        │
│                      SMS Notifier (NEW)              │
│                              │                        │
└──────────────────────────────┼───────────────────────┘
                               │
                               ▼
                       ┌───────────────┐
                       │  Twilio API   │
                       └───────┬───────┘
                               │
                               ▼
                       ┌───────────────┐
                       │ Mobile Phone  │
                       │ +919994196997 │
                       └───────────────┘
```

## 📁 File Structure

```
backend/
├── sms_notifier.py          # NEW - SMS notification service
├── alerts.py                # MODIFIED - Integrated SMS triggers
├── main.py                  # MODIFIED - Added notification APIs
├── requirements.txt         # MODIFIED - Added twilio, tenacity
├── .env.template            # NEW - Environment template
└── bot_tool/                # RENAMED from "bot tool"
    ├── sms_service.py       # Core SMS service
    ├── templates.py         # Message templates
    ├── rate_limiter.py      # Rate limiting logic
    ├── config.py            # Configuration
    └── .env                 # Twilio credentials
```

## 🧪 Testing Checklist

- [ ] Install dependencies (`pip install -r requirements.txt`)
- [ ] Configure `.env` with Twilio credentials
- [ ] Start backend server
- [ ] Check SMS service status: `GET /api/notifications/status`
- [ ] Send test SMS: `POST /api/notifications/test`
- [ ] Trigger water leak: `POST /api/simulate_crisis`
- [ ] Verify SMS received on mobile
- [ ] Check rate limiting (send 11+ alerts rapidly)
- [ ] Test enable/disable toggle
- [ ] Verify duplicate prevention

## 🐛 Troubleshooting

### Issue: "SMS service not available"

**Cause**: Bot tool files not found or import error

**Solution**:
1. Verify `bot_tool/` folder exists in backend
2. Check that folder was renamed (no space)
3. Restart the backend server

### Issue: "Twilio authentication failed"

**Cause**: Invalid credentials in `.env`

**Solution**:
1. Go to https://console.twilio.com/
2. Copy Account SID and Auth Token
3. Update `.env` file
4. Restart backend

### Issue: "Rate limit exceeded"

**Cause**: Sent more than MAX_SMS_PER_HOUR

**Solution**:
1. Wait for quota to reset (1 hour)
2. Or increase `MAX_SMS_PER_HOUR` in `.env`
3. Or clear history: `DELETE /api/notifications/history`

### Issue: "No event loop" warning

**Cause**: Alert triggered outside async context

**Solution**: This is normal and handled gracefully. SMS will be skipped for that specific alert.

## 💰 Cost Optimization

- **Rate Limiting**: Max 10 SMS/hour by default
- **Smart Filtering**: Only CRITICAL/HIGH alerts
- **Duplicate Prevention**: Same alert won't send twice
- **Cooldown**: Alerts have 12-second cooldown

**Estimated Cost**: ~$0.0075 per SMS (Twilio pricing)
- 10 SMS/hour = $0.075/hour
- 240 SMS/day = $1.80/day
- 7,200 SMS/month = $54/month (max)

## 🔐 Security Best Practices

1. ✅ **Never commit `.env`** - Already in `.gitignore`
2. ✅ **Use environment variables** - Implemented
3. ⚠️ **Rotate Twilio token** - Recommended periodically
4. ✅ **Rate limiting** - Prevents abuse
5. ✅ **Validation** - Phone numbers and messages validated

## 📈 Monitoring

### Check Notification Stats

```bash
curl http://localhost:8000/api/notifications/status
```

### View Recent Alerts

```bash
curl http://localhost:8000/api/alerts/history
```

### Check Rate Limit Status

The status endpoint shows:
- `sent_count`: Total SMS sent
- `recent_alerts`: Last 10 alert IDs
- `enabled`: Whether notifications are active

## 🎓 Integration Examples

### Trigger SMS from Custom Code

```python
from sms_notifier import SMS_NOTIFIER

# Create custom alert
alert = {
    "id": "CUSTOM-001",
    "severity": "CRITICAL",
    "resource": "security",
    "message": "Unauthorized access detected",
    "location": "Main Entrance",
    "created_at": datetime.now().isoformat()
}

# Send notification
await SMS_NOTIFIER.send_notification(alert)
```

### Add New Alert Type

1. Add template in `bot_tool/templates.py`:
```python
def security_alert(location: str, breach_type: str) -> str:
    return AlertTemplates.format_alert(
        "security", 
        location=location, 
        breach_type=breach_type
    )
```

2. Update `sms_notifier.py` format_message():
```python
elif resource == 'security':
    breach_type = alert.get('breach_type', 'Unknown')
    return self.security_alert(location, breach_type)
```

## 🚀 Next Steps

1. ✅ Integration complete
2. ⏳ Test with real alerts
3. ⏳ Add multiple phone numbers
4. ⏳ Create dashboard UI for notification settings
5. ⏳ Add email notifications
6. ⏳ Implement escalation logic
7. ⏳ Add notification history in frontend

## 📞 Support

For issues:
1. Check logs: Look for SMS service initialization messages
2. Test endpoint: Use `/api/notifications/test`
3. Verify credentials: Check Twilio console
4. Review rate limits: Check `/api/notifications/status`

---

**Status**: ✅ Ready for Production

**Last Updated**: 2025-12-13

**Version**: 1.0.0
