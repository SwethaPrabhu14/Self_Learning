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
# The CSV in this repo uses mixed/uppercase column names (e.g. "RPM", "Coolant_Temp").
# Normalize headers to lowercase and map common names so the script works robustly.
df = pd.read_csv("src/components/Vehicle_Datasets.csv")  # 5000 rows with all vehicle monitoring data
# Normalize column names to lowercase and strip whitespace
df.columns = [c.strip().lower() for c in df.columns]
# Map known header variants to the keys this script expects
df = df.rename(columns={
    'battery_voltage': 'battery',
    'latitude': 'lat',
    'longitude': 'lon'
})

# Train IsolationForest on normal RPM & temperature ranges
X_train = np.array([[2000, 85], [2200, 90], [1800, 80], [2500, 95]])
model = IsolationForest(contamination=0.1)
model.fit(X_train)

try:
    client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION1)
except TypeError:
    # Fallback for older paho-mqtt versions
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
        "time": str(row.get("time", "")),
        "alert": row.get("alert", 0),
        "alert_code": row.get("alert_code", 0),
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

client.loop_forever()