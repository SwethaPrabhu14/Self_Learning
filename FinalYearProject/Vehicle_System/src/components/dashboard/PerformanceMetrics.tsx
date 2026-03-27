import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Activity, Wind, Zap, Fuel, AlertCircle } from 'lucide-react';

interface PerformanceMetric {
  label: string;
  value: number;
  unit: string;
  status: 'good' | 'warning' | 'critical';
  icon: React.ReactNode;
}

export const PerformanceMetrics: React.FC = () => {
  const metrics: PerformanceMetric[] = [
    {
      label: 'Engine Efficiency',
      value: 87,
      unit: '%',
      status: 'good',
      icon: <Activity className="h-4 w-4" />,
    },
    {
      label: 'Fuel Efficiency',
      value: 72,
      unit: '%',
      status: 'good',
      icon: <Fuel className="h-4 w-4" />,
    },
    {
      label: 'Emission Control',
      value: 94,
      unit: '%',
      status: 'good',
      icon: <Wind className="h-4 w-4" />,
    },
    {
      label: 'Battery Health',
      value: 85,
      unit: '%',
      status: 'good',
      icon: <Zap className="h-4 w-4" />,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good':
        return 'bg-green-500';
      case 'warning':
        return 'bg-yellow-500';
      case 'critical':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {metrics.map((metric, idx) => (
          <Card key={idx} className="overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium flex items-center">
                  {metric.icon}
                  <span className="ml-2">{metric.label}</span>
                </CardTitle>
                <span className={`px-2 py-1 rounded text-xs font-semibold text-white ${getStatusColor(metric.status)}`}>
                  {metric.status.toUpperCase()}
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-3xl font-bold">{metric.value}</span>
                <span className="text-lg text-muted-foreground">{metric.unit}</span>
              </div>
              <Progress value={metric.value} className="h-2" />
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <AlertCircle className="h-5 w-5 mr-2 text-yellow-500" />
            Performance Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start space-x-3 p-3 bg-white dark:bg-blue-900/20 rounded-lg border-l-4 border-white">
            <span className="text-white font-bold">✓</span>
            <div>
              <p className="font-medium">Maintain Steady Speed</p>
              <p className="text-sm text-muted-foreground">Your acceleration patterns are aggressive. Smooth acceleration improves efficiency by 15%.</p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-3 bg-white dark:bg-green-900/20 rounded-lg border-l-4 border-white">
            <span className="text-white font-bold">✓</span>
            <div>
              <p className="font-medium">Excellent Braking</p>
              <p className="text-sm text-muted-foreground">Your regenerative braking is working well, maintaining battery health.</p>
            </div>
          </div>
          <div className="flex items-start space-x-3 p-3 bg-white dark:bg-orange-900/20 rounded-lg border-l-4 border-white">
            <span className="text-white font-bold">!</span>
            <div>
              <p className="font-medium">Tire Pressure Check</p>
              <p className="text-sm text-muted-foreground">Next maintenance scheduled in 250 km. Consider tire pressure adjustment.</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>System Diagnostics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
              <span className="text-sm">Engine Oil Level</span>
              <span className="text-sm font-medium text-green-500">✓ Normal</span>
            </div>
            <div className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
              <span className="text-sm">Coolant System</span>
              <span className="text-sm font-medium text-green-500">✓ Normal</span>
            </div>
            <div className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
              <span className="text-sm">Transmission Fluid</span>
              <span className="text-sm font-medium text-green-500">✓ Normal</span>
            </div>
            <div className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
              <span className="text-sm">Brake System</span>
              <span className="text-sm font-medium text-green-500">✓ Normal</span>
            </div>
            <div className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
              <span className="text-sm">Suspension</span>
              <span className="text-sm font-medium text-yellow-500">⚠ Check Soon</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};