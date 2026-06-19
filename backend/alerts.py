from datetime import datetime, timezone
from typing import Dict, Any, List
import time
import asyncio
import logging
from state import STATE

# Import SMS notifier for mobile push notifications
try:
    from sms_notifier import SMS_NOTIFIER
    SMS_AVAILABLE = True
except ImportError:
    SMS_AVAILABLE = False
    logging.warning("SMS notifier not available")



def iso_now() -> str:
    return datetime.now(timezone.utc).isoformat()


def _cooldown_ok(key: str, cooldown_s: int) -> bool:
    now = time.time()
    last = STATE.last_alert_ts.get(key, 0.0)
    if now - last >= cooldown_s:
        STATE.last_alert_ts[key] = now
        return True
    return False


def _push_alert(alert: Dict[str, Any]) -> None:
    """
    Add alert to state and trigger SMS notification if applicable
    """
<<<<<<< HEAD
    if "ts" not in alert:
        alert["ts"] = alert.get("created_at", iso_now())
=======
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
    STATE.alerts.append(alert)
    
    # Send SMS notification for critical/high severity alerts
    if SMS_AVAILABLE:
        try:
            # Create task to send SMS asynchronously
            asyncio.create_task(SMS_NOTIFIER.send_notification(alert))
        except RuntimeError:
            # If no event loop is running, log warning
            logging.warning(f"Cannot send SMS for alert {alert.get('id')}: No event loop")
    
    # Keep last 20 alerts only
    if len(STATE.alerts) > 20:
        STATE.alerts = STATE.alerts[-20:]


def evaluate_alerts() -> List[Dict[str, Any]]:
    """
    Runs rule engine on latest telemetry + crisis flags.
    Uses cooldown so alerts don't spam every second.
    Returns current alert list (last 20).
    """
    t = STATE.telemetry
    energy = t["energy_kwh"]
    water = t["water_lpm"]
    waste = t["waste_pct"]

    # ENERGY
    if STATE.crisis_state["energy_spike"] or energy > 180:
        if _cooldown_ok("energy_spike", 12):
            _push_alert({
                "id": "ALRT-ENERGY-001",
                "severity": "HIGH",
                "resource": "energy",
                "message": "Energy spike detected (possible AC/lights left ON).",
                "location": "SmartEco Campus - Building A",
                "consumption": round(energy, 2),
                "expected": 120.0,
                "estimated_loss_inr": 850,
<<<<<<< HEAD
                "created_at": iso_now(),
                "ts": iso_now()
=======
                "created_at": iso_now()
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
            })

    # WATER
    if STATE.crisis_state["water_leak"] or water > 60:
        if _cooldown_ok("water_leak", 12):
            _push_alert({
                "id": "ALRT-WATER-001",
                "severity": "CRITICAL",
                "resource": "water",
                "message": "Water anomaly detected (possible leak / tap left open).",
                "location": "SmartEco Campus - Main Building",
                "flow_rate": round(water, 2),
                "estimated_loss_inr": 600,
<<<<<<< HEAD
                "created_at": iso_now(),
                "ts": iso_now()
=======
                "created_at": iso_now()
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
            })

    # WASTE
    if STATE.crisis_state["waste_overflow"] or waste > 85:
        if _cooldown_ok("waste_overflow", 1800): # 30 mins cooldown
            _push_alert({
                "id": "ALRT-WASTE-001",
                "severity": "HIGH",  # Changed to HIGH to trigger SMS
                "resource": "waste",
                "message": f"Waste Alert: Almost 85% is filled ({int(waste)}%). Collection required.",
                "location": "SmartEco Campus - Main Building",
                "capacity": int(waste),
                "estimated_loss_inr": 300,
<<<<<<< HEAD
                "created_at": iso_now(),
                "ts": iso_now()
=======
                "created_at": iso_now()
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
            })

    return STATE.alerts
