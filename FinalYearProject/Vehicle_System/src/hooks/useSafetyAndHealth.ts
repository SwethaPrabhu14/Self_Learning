import { useState, useEffect } from 'react';
import { AlertTriangle, Eye, Shield, Zap, LucideIcon } from 'lucide-react';

interface SafetyAlert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  timestamp: Date;
  iconName: string;
}

interface HealthData {
  engineHealth: number;
  brakeHealth: number;
  tireHealth: number;
  transmissionHealth: number;
  nextMaintenance: number;
  maintenanceAlerts: string[];
}

interface AIInsight {
  id: string;
  type: 'prediction' | 'optimization' | 'behavior' | 'efficiency';
  title: string;
  description: string;
  confidence: number;
  impact: 'high' | 'medium' | 'low';
}

export const useSafetyAndHealth = (isSimulating: boolean, speed: number, rpm: number) => {
  const [safetyAlerts, setSafetyAlerts] = useState<SafetyAlert[]>([]);
  const [driverScore, setDriverScore] = useState(92);
  const [collisionRisk, setCollisionRisk] = useState(15);
  
  const [healthData, setHealthData] = useState<HealthData>({
    engineHealth: 87,
    brakeHealth: 92,
    tireHealth: 78,
    transmissionHealth: 89,
    nextMaintenance: 23,
    maintenanceAlerts: ['Oil change recommended', 'Tire rotation due'],
  });

  const [aiInsights, setAiInsights] = useState<AIInsight[]>([
    {
      id: '1',
      type: 'efficiency',
      title: 'Fuel Optimization',
      description: 'Your current driving pattern could save 15% more fuel by maintaining steady acceleration.',
      confidence: 87,
      impact: 'medium'
    },
    {
      id: '2',
      type: 'prediction',
      title: 'Maintenance Prediction',
      description: 'Brake pads may need replacement in approximately 2,500 miles based on current wear patterns.',
      confidence: 94,
      impact: 'high'
    }
  ]);

  const [drivingEfficiency, setDrivingEfficiency] = useState(78);
  const [fuelEfficiency, setFuelEfficiency] = useState(28.5);
  const [predictiveAlerts, setPredictiveAlerts] = useState<string[]>([
    'Engine temperature trending higher than normal - monitor closely',
    'Tire pressure in rear left tire decreasing gradually'
  ]);

  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      // Simulate safety monitoring
      const alerts: SafetyAlert[] = [];
      
      // Speed-based alerts
      if (speed > 70) {
        alerts.push({
          id: `speed-${Date.now()}`,
          type: 'warning',
          title: 'High Speed Detected',
          description: `Current speed ${speed.toFixed(0)} MPH exceeds recommended limits`,
          timestamp: new Date(),
          iconName: 'AlertTriangle'
        });
      }

      // RPM-based alerts
      if (rpm > 6000) {
        alerts.push({
          id: `rpm-${Date.now()}`,
          type: 'critical',
          title: 'High RPM Warning',
          description: 'Engine RPM in red zone - reduce acceleration immediately',
          timestamp: new Date(),
          iconName: 'Zap'
        });
      }

      // Random safety alerts simulation
      if (Math.random() < 0.1) { // 10% chance every update
        const alertTypes = [
          {
            type: 'info' as const,
            title: 'Lane Departure Warning',
            description: 'Vehicle slightly drifting from lane center',
            iconName: 'Eye'
          },
          {
            type: 'warning' as const,
            title: 'Following Distance',
            description: 'Maintain safe distance from vehicle ahead',
            iconName: 'Shield'
          }
        ];
        
        const randomAlert = alertTypes[Math.floor(Math.random() * alertTypes.length)];
        alerts.push({
          id: `random-${Date.now()}`,
          type: randomAlert.type,
          title: randomAlert.title,
          description: randomAlert.description,
          timestamp: new Date(),
          iconName: randomAlert.iconName
        });
      }

      setSafetyAlerts(prev => {
        const newAlerts = [...alerts, ...prev].slice(0, 5); // Keep only latest 5
        return newAlerts;
      });

      // Update driver score based on driving behavior
      setDriverScore(prev => {
        let score = prev;
        if (speed > 80) score = Math.max(0, score - 1);
        if (rpm > 6000) score = Math.max(0, score - 2);
        if (speed < 10 && rpm < 1000) score = Math.min(100, score + 0.1);
        return Math.round(score);
      });

      // Update collision risk
      setCollisionRisk(prev => {
        let risk = prev;
        if (speed > 70) risk = Math.min(100, risk + 0.5);
        if (speed < 30) risk = Math.max(0, risk - 0.2);
        return Math.round(risk * 10) / 10;
      });

      // Simulate health degradation
      setHealthData(prev => ({
        ...prev,
        engineHealth: Math.max(0, prev.engineHealth - (rpm > 5000 ? 0.01 : 0.001)),
        brakeHealth: Math.max(0, prev.brakeHealth - (speed > 60 ? 0.005 : 0.001)),
        tireHealth: Math.max(0, prev.tireHealth - 0.001),
        transmissionHealth: Math.max(0, prev.transmissionHealth - 0.001),
      }));

      // Update driving efficiency
      setDrivingEfficiency(prev => {
        let efficiency = prev;
        if (speed > 45 && speed < 65) efficiency = Math.min(100, efficiency + 0.1);
        if (speed > 80 || rpm > 4000) efficiency = Math.max(0, efficiency - 0.5);
        return Math.round(efficiency * 10) / 10;
      });

    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, [isSimulating, speed, rpm]);

  const clearAlert = (alertId: string) => {
    setSafetyAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  return {
    // Safety
    safetyAlerts,
    driverScore,
    collisionRisk,
    clearAlert,
    
    // Health
    healthData,
    
    // AI Insights
    aiInsights,
    drivingEfficiency,
    fuelEfficiency,
    predictiveAlerts,
  };
};