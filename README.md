# SmartEco - AI-Powered Campus Energy & Resource Optimizer

An autonomous IoT orchestration system. SmartEco monitors live electricity loads, water flow rates, and waste bin levels, utilizing real-time AI modeling and threshold rules to automatically override grid actuators and dispatch warning notifications.

---

## 🚀 Key Features

*   **Live Telemetry & Digital Twin**: Symmetrical full-width telemetry panels featuring electricity load (kWh), water flow rate (LPM), and waste capacity (%) gauges with resource-specific border glows. Displays an interactive SVG digital twin map of the campus and inline level-by-level breakdowns with real-time stats (AQI, Humidity, Latency, and Security checks).
*   **Actuator Overrides & Controls**: Clickable tactile control cards with pulsing neon status indicator lights to manually override physical hardware relays (Water pipe flow, water valves, grid lights, waste compactor compression cycles) and software systems (Auto lights, HVAC AC, ventilation, heating).
*   **AI Diagnostics & ROI Analytics**: Tracks predictive health scores, forecasting model accuracies, annual payback schedules, and predicted monthly savings in real-time. Features an emerald-gradient linear AreaChart representing savings flow and a warning notification history log.
*   **Simulated Threat Center**: Stress injectors simulating waste spills, energy surges, and water leaks to test threshold rule engines.
*   **Twilio Notification Node**: Automatic SMS alerts dispatched to Twilio gateways for critical-severity sensors.

---

## 🛠️ Technology Stack

*   **Frontend UI**: React.js, TailwindCSS (for responsive layouts), Recharts (Area and Bar flow charts), Lucide React (vector icons), Framer Motion (tactile spring physics, route transitions), Vite.
*   **Backend Server**: FastAPI (Python), MongoDB Atlas (persistent database layers), Twilio SMS notifications gateway.
*   **Machine Learning Engine**: 
    *   `IsolationForest`: Real-time sensory anomaly checks and patterns recognition.
    *   `RandomForestRegressor`: AI campus predictive health score calculation.

---

## ⚙️ Local Installation & Setup

Follow these steps to run the SmartEco project locally on your system:

### Prerequisites
*   [Node.js](https://nodejs.org/) (v16+)
*   [Python 3.12](https://www.python.org/downloads/)

### 1. Backend Server Setup
1.  Navigate to the backend directory:
    ```bash
    cd backend
    ```
2.  Install Python dependencies:
    ```bash
    pip install -r requirements.txt
    ```
3.  Start the FastAPI server:
    ```bash
    python -m uvicorn main:app --host 0.0.0.0 --port 8000
    ```
    The API docs will be available at: `http://localhost:8000/docs`.

### 2. Frontend React Setup
1.  Navigate to the frontend directory:
    ```bash
    cd ../frontend
    ```
2.  Install npm packages:
    ```bash
    npm install
    ```
3.  Start the Vite development server:
    ```bash
    npm run dev
    ```
    Open your browser and navigate to `http://localhost:5173/` to view the console.

---

## 📁 Repository Directory Structure

```
SmartEco/
├── backend/            # FastAPI Python server
│   ├── main.py         # App entry and WebSocket broadcaster loop
│   ├── simulator.py    # Campus sensory telemetry simulation
│   ├── alerts.py       # Threshold rule evaluation engine
│   ├── kpi.py          # Payback and ROI math formulas
│   ├── ml_models.py    # AI Engine (IsolationForest & RandomForest)
│   └── database.py     # MongoDB Atlas client layer
├── frontend/           # React Client Application
│   ├── src/
│   │   ├── components/ # Telemetry, Controls, and Analytics widgets
│   │   ├── App.jsx     # Header navigation and route layout
│   │   ├── index.css   # Global Outfit font styling and design tokens
│   │   └── main.jsx    # React entry mount
│   └── index.html      # Browser page meta headers
```

---

## 🐙 Push to GitHub Instructions

If you need to commit your changes and push them to the GitHub remote repository:

1.  Verify the repository remote url:
    ```bash
    git remote -v
    ```
    If not set, add it:
    ```bash
    git remote add origin https://github.com/renishandrick/SmartEco.git
    ```
2.  Stage your modifications:
    ```bash
    git add .
    ```
3.  Commit your work:
    ```bash
    git commit -m "feat: complete visual overhaul with symmetrical segments, elegant Outfit typography, and AI anomaly cooldown fix"
    ```
4.  Push to branch:
    ```bash
    git push -u origin main
    ```
