import time
from flask import Flask, jsonify
import pandas as pd
import threading
import paho.mqtt.client as mqtt
import json
from sklearn.ensemble import IsolationForest
import numpy as np
import os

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

def on_message(client, userdata, message):
    global latest_message
    latest_message = json.loads(message.payload.decode("utf-8"))

def mqtt_publish_thread():
    client = mqtt.Client()
    client.connect("broker.hivemq.com", 1883, 60)
    client.on_message = on_message
    client.subscribe("vehicle/alerts")  # separate topic for alerts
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