import time
from flask import Flask, jsonify
import pandas as pd
import threading
import paho.mqtt.client as mqtt
import json
from sklearn.ensemble import IsolationForest
import numpy as np
import os
import smtplib
from email.message import EmailMessage
from dotenv import load_dotenv

app = Flask(__name__)

# Change directory
os.chdir(r"C:\Users\prabh\gitrepo\Full-Stack\FinalYearProject\Vehicle_System")

# Load consolidated dataset (5000 rows with all vehicle monitoring data)
df = pd.read_csv(r"C:\Users\prabh\gitrepo\Full-Stack\FinalYearProject\Vehicle_System\src\components\Vehicle_Datasets.csv")

# Train IsolationForest on normal RPM & temperature ranges
X_train = np.array([[2000, 85], [2200, 90], [1800, 80], [2500, 95]])
model = IsolationForest(contamination=0.1, random_state=42)
model.fit(X_train)

# Store latest MQTT message
latest_message = {}

# Load email config from environment (.env)
load_dotenv()
EMAIL_ENABLED = os.getenv("EMAIL_ENABLED", "false").lower() in ("1", "true", "yes")
SMTP_HOST = os.getenv("SMTP_HOST", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", 587))
SMTP_USER = os.getenv("SMTP_USER", "")
SMTP_PASS = os.getenv("SMTP_PASS", "")
ALERT_RECIPIENT = os.getenv("ALERT_RECIPIENT", "prabhuswetha331@gmail.com")

def send_alert_email(subject: str, body: str) -> bool:
    if not EMAIL_ENABLED:
        print("Email disabled (EMAIL_ENABLED not true)")
        return False
    if not SMTP_USER or not SMTP_PASS:
        print("SMTP credentials not set; cannot send email")
        return False
    try:
        msg = EmailMessage()
        msg["From"] = SMTP_USER
        msg["To"] = ALERT_RECIPIENT
        msg["Subject"] = subject
        msg.set_content(body)

        with smtplib.SMTP(SMTP_HOST, SMTP_PORT) as server:
            server.starttls()
            server.login(SMTP_USER, SMTP_PASS)
            server.send_message(msg)
        print("Alert email sent to", ALERT_RECIPIENT)
        return True
    except Exception as e:
        print("Failed to send alert email:", e)
        return False

def on_message(client, userdata, message):
    global latest_message
    try:
        payload = json.loads(message.payload.decode("utf-8"))
    except Exception:
        payload = {"raw": message.payload.decode("utf-8")}
    latest_message = payload

    # Check for anomaly or alert fields and send email if configured
    try:
        anomaly_flag = str(payload.get("anomaly", "no")).lower() == "yes"
        alert_val = payload.get("alert") or payload.get("alert_code")
        alert_present = False
        if alert_val is not None:
            try:
                alert_present = int(alert_val) > 0
            except Exception:
                alert_present = True

        if anomaly_flag or alert_present:
            subj = "Vehicle Alert: {}".format("Anomaly" if anomaly_flag else "Alert")
            body = f"Received alert message:\n\n{json.dumps(payload, indent=2)}"
            send_alert_email(subj, body)
    except Exception as e:
        print("Error processing alert conditions:", e)

def mqtt_publish_thread():
    client = mqtt.Client()
    client.connect("broker.hivemq.com", 1883, 60)
    client.on_message = on_message
    client.subscribe("vehicle/data")  # subscribe to vehicle data topic
    client.loop_start()

    for _, row in df.iterrows():
        rpm = row["RPM"]
        coolant_temp = row["Coolant_Temp"]
        data = {
            "device_id": row["device_id"] if "device_id" in row else "veh_001",
            "speed": row["Speed"],
            "rpm": rpm,
            "coolant_temp": coolant_temp,
            "battery": row["Battery_Voltage"],
            "lat": row["Latitude"],
            "lon": row["Longitude"],
            "accel_x": row["Accel_X"],
            "accel_y": row["Accel_Y"],
            "accel_z": row["Accel_Z"]
        }
        # Anomaly detection
        sample = np.array([[rpm, coolant_temp]])
        anomaly = model.predict(sample)[0]
        data["anomaly"] = "yes" if anomaly == -1 else "no"

        client.publish("vehicle/data", json.dumps(data))
        print("Published:", data)
        time.sleep(1)

    client.loop_stop()

# Start MQTT publisher in background
threading.Thread(target=mqtt_publish_thread, daemon=True).start()

@app.route("/api/dataset")
def get_dataset():
    return df.to_json(orient="records")

@app.route("/api/latest")
def get_latest():
    return jsonify(latest_message)

if __name__ == "__main__":
    # Run without the reloader so it can be started as a detached process
    app.run(host="0.0.0.0", port=5000, debug=False)