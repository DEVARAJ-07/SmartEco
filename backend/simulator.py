import math
import random
<<<<<<< HEAD
import datetime
=======
from datetime import datetime
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
from state import STATE


def _clamp(x: float, lo: float, hi: float) -> float:
    return max(lo, min(hi, x))


def update_telemetry_from_simulator() -> None:
    """
<<<<<<< HEAD
    Simulates campus telemetry metrics in real-time,
    incorporating the override states of hardware and software controls.
    """
    now = datetime.datetime.now()
    hour = now.hour
    dow = now.weekday()

    # 1. Base campus activity curve (peaks at mid-day, low at night)
    activity = 0.5 + 0.5 * math.sin((hour - 6) / 24 * 2 * math.pi)
    activity = _clamp(activity, 0.05, 1.0)

    # 2. Energy calculations (kWh)
    energy_base = 70 + 140 * activity + random.uniform(-8, 8)
    if dow >= 5:  # Weekend energy drop
        energy_base *= 0.8

    # Apply control override impacts on Energy
    energy_impact = 0.0
    if not STATE.control_states.get("lights_hw", True):
        energy_impact -= 30.0  # Turn off hardware lights => save 30kWh
    if not STATE.control_states.get("lights_sw", True):
        energy_impact -= 15.0  # Turn off smart lights => save 15kWh
    if not STATE.control_states.get("ac", True):
        energy_impact -= 40.0  # Turn off HVAC AC => save 40kWh
    if not STATE.control_states.get("ventilation", True):
        energy_impact -= 10.0  # Turn off ventilation => save 10kWh
    if STATE.control_states.get("heating", False):
        energy_impact += 35.0  # Turn on heating => add 35kWh

    energy = energy_base + energy_impact

    # 3. Water calculations (LPM)
=======
    Option B simulator: directly updates STATE.telemetry.
    Produces realistic-ish patterns + crisis overrides.
    """
    now = datetime.now()
    hour = now.hour
    dow = now.weekday()

    # Base campus "activity" curve
    # Peak around 14:00, low at night
    activity = 0.5 + 0.5 * math.sin((hour - 6) / 24 * 2 * math.pi)
    activity = _clamp(activity, 0.05, 1.0)

    # Energy baseline (kWh)
    energy = 70 + 140 * activity + random.uniform(-8, 8)
    # Slight weekday effect
    if dow >= 5:  # weekend
        energy *= 0.8

    # Water baseline (LPM) with meal spikes
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
    meal_spike = 0.0
    if 12 <= hour <= 14:
        meal_spike += 20
    if 18 <= hour <= 20:
        meal_spike += 15
<<<<<<< HEAD
    water_base = 8 + 25 * activity + meal_spike + random.uniform(-2, 2)

    # Apply control override impacts on Water Flow
    if not STATE.control_states.get("pipe", True) or not STATE.control_states.get("water_valve", True):
        water = 0.0  # Turning off main pipe or valve drops flow rate to zero!
    else:
        water = water_base

    # 4. Waste level calculations (%)
    waste = STATE.telemetry.get("waste_pct", 30.0)
    
    # If the compactor is turned on/activated, it compresses waste to 0%
    if STATE.control_states.get("dustbin", False):
        waste = 0.0
        STATE.control_states["dustbin"] = False  # Reset compactor trigger
        STATE.crisis_state["waste_overflow"] = False  # Clear crisis if any
    else:
        # Normal gradual increase
        increment = (0.04 + 0.04 * activity) + random.uniform(-0.01, 0.02)
        waste += increment

    # Reset waste daily at 18:00
=======
    water = 8 + 25 * activity + meal_spike + random.uniform(-2, 2)

    # Waste baseline (%): gradual increase, reset once per day around 18:00
    waste = STATE.telemetry.get("waste_pct", 30.0)
    # Increase rate depends on activity (Slowed down for ~25 mins fill time)
    # Target: 100% in 1500 ticks => ~0.06 per tick
    increment = (0.04 + 0.04 * activity) + random.uniform(-0.01, 0.02)
    waste += increment
    waste = _clamp(waste, 0, 100)

    # Reset waste once per day at 18:00 (simulate collection)
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
    if hour == 18 and STATE.last_waste_reset_hour != hour:
        waste = random.uniform(10, 25)
        STATE.last_waste_reset_hour = hour

<<<<<<< HEAD
    # Crisis overrides (Inject severe telemetry anomalies)
    if STATE.crisis_state.get("energy_spike", False):
        energy += random.uniform(100, 180)
    if STATE.crisis_state.get("water_leak", False):
        # Force high water flow even if controls are off, representing a physical pipe burst
        water = max(water, random.uniform(70, 130))
    if STATE.crisis_state.get("waste_overflow", False):
        waste = max(waste, random.uniform(93, 98))

    # Clamp telemetry bounds
    energy = _clamp(energy, 5, 600)
=======
    # Crisis overrides (WOW demo)
    if STATE.crisis_state["energy_spike"]:
        energy += random.uniform(80, 150)

    if STATE.crisis_state["water_leak"]:
        water += random.uniform(50, 120)

    if STATE.crisis_state["waste_overflow"]:
        waste = max(waste, random.uniform(92, 99))

    # Clamp final
    energy = _clamp(energy, 10, 600)
>>>>>>> 5ecfa31a9c579f4ba6faea8c0a6d0e5d08325edb
    water = _clamp(water, 0, 250)
    waste = _clamp(waste, 0, 100)

    STATE.telemetry = {
        "energy_kwh": round(energy, 2),
        "water_lpm": round(water, 2),
        "waste_pct": round(waste, 2),
    }
