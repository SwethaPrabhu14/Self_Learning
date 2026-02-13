import paho.mqtt.client as mqtt
import json

c = mqtt.Client()
try:
    c.connect('broker.hivemq.com', 1883, 60)
    msg = {'device_id': 'test_trigger', 'time': '2026-02-13T00:00:00', 'rpm': 1000, 'anomaly': 'yes', 'alert': 1, 'alert_code': 99}
    c.publish('vehicle/data', json.dumps(msg))
    print('published test message:', msg)
    c.disconnect()
except Exception as e:
    print('publish failed:', e)