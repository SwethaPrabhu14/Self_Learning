import time
import json
import paho.mqtt.client as mqtt
from sklearn.ensemble import IsolationForest
import numpy as np
import pandas as pd
import subprocess

# Install necessary packages
try:
    import pandas
    import sklearn
    import paho.mqtt
    import numpy
except ImportError:
    import pip
    pip.main(['install', 'pandas', 'scikit-learn', 'paho-mqtt', 'numpy'])

# Load dataset
df = pd.read_csv("vehicle_data.csv")  # Change filename as needed

# Train IsolationForest on normal RPM & temperature ranges
X_train = np.array([[2000, 85], [2200, 90], [1800, 80], [2500, 95]])
model = IsolationForest(contamination=0.1)
model.fit(X_train)

client = mqtt.Client(protocol=mqtt.MQTTv311)
client.connect("broker.hivemq.com", 1883, 60)
client.subscribe("vehicle/data")

def on_message(client, userdata, message):
    data = json.loads(message.payload.decode("utf-8"))
    print("Received:", data)

client.on_message = on_message

for _, row in df.iterrows():
    rpm = row["rpm"]
    coolant_temp = row["coolant_temp"]
    data = {
        "device_id": row.get("device_id", "veh_001"),
        "speed": row["speed"],
        "rpm": rpm,
        "coolant_temp": coolant_temp,
        "battery": row["battery"],
        "lat": row["lat"],
        "lon": row["lon"],
        "accel_x": row["accel_x"],
        "accel_y": row["accel_y"],
        "accel_z": row["accel_z"]
    }
    # Anomaly detection
    sample = np.array([[rpm, coolant_temp]])
    anomaly = model.predict(sample)[0]
    data["anomaly"] = "yes" if anomaly == -1 else "no"

    client.publish("vehicle/data", json.dumps(data))
    print("Published:", data)
    time.sleep(1)

subprocess.call(["python", "vehicle_mqtt_simulator.py"])