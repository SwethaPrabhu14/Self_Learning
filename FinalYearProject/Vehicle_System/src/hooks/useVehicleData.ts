import { useState, useEffect } from 'react';

interface VehicleData {
  speed: number;
  rpm: number;
  fuelLevel: number;
  batteryLevel: number;
  temperature: number;
  odometer: number;
  tripDistance: number;
}

export const useVehicleData = () => {
  const [data, setData] = useState<VehicleData>({
    speed: 0,
    rpm: 800,
    fuelLevel: 75,
    batteryLevel: 89,
    temperature: 68,
    odometer: 42386,
    tripDistance: 127.3,
  });

  const [isSimulating, setIsSimulating] = useState(false);

  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      setData(prev => {
        // Simulate driving behavior
        const targetSpeed = 35 + Math.sin(Date.now() / 10000) * 25; // Varies between 10-60 mph
        const speedDiff = targetSpeed - prev.speed;
        const newSpeed = Math.max(0, prev.speed + speedDiff * 0.1);
        
        // RPM roughly correlates with speed
        const targetRPM = 800 + (newSpeed * 45); // Base idle + speed factor
        const rpmDiff = targetRPM - prev.rpm;
        const newRPM = Math.max(600, prev.rpm + rpmDiff * 0.15);
        
        // Gradually decrease fuel and battery
        const fuelDecrease = isSimulating ? 0.001 : 0;
        const batteryDecrease = isSimulating ? 0.0005 : 0;
        
        // Temperature fluctuates slightly
        const tempVariation = (Math.random() - 0.5) * 0.5;
        
        // Trip distance increases with speed
        const distanceIncrease = newSpeed * (1000 / 3600) / 1000; // mph to miles per update
        
        return {
          speed: Math.round(newSpeed * 10) / 10,
          rpm: Math.round(newRPM),
          fuelLevel: Math.max(0, prev.fuelLevel - fuelDecrease),
          batteryLevel: Math.max(0, prev.batteryLevel - batteryDecrease),
          temperature: Math.min(100, Math.max(60, prev.temperature + tempVariation)),
          odometer: prev.odometer + distanceIncrease,
          tripDistance: prev.tripDistance + distanceIncrease,
        };
      });
    }, 100); // Update every 100ms for smooth animation

    return () => clearInterval(interval);
  }, [isSimulating]);

  const toggleSimulation = () => {
    setIsSimulating(!isSimulating);
  };

  const resetTrip = () => {
    setIsSimulating(false);
    setData({
      speed: 0,
      rpm: 800,
      fuelLevel: 75,
      batteryLevel: 89,
      temperature: 68,
      odometer: 42386,
      tripDistance: 0,
    });
  };

  return {
    data,
    isSimulating,
    toggleSimulation,
    resetTrip,
  };
};