import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertCircle, CheckCircle, AlertTriangle, Info, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface Alert {
  id: string;
  type: 'critical' | 'warning' | 'info' | 'success';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

const mockAlerts: Alert[] = [
  {
    id: '1',
    type: 'critical',
    title: 'Engine Temperature High',
    message: 'Coolant temperature reached 115°C. Recommended to stop and cool down.',
    timestamp: '5 min ago',
    read: false,
  },
  {
    id: '2',
    type: 'warning',
    title: 'Low Fuel Warning',
    message: 'Fuel level below 20%. Nearest gas station is 12 km away.',
    timestamp: '15 min ago',
    read: false,
  },
  {
    id: '3',
    type: 'warning',
    title: 'Tire Pressure Alert',
    message: 'Front left tire pressure is 5% below recommended level.',
    timestamp: '28 min ago',
    read: false,
  },
  {
    id: '4',
    type: 'info',
    title: 'Scheduled Maintenance',
    message: 'Oil change recommended in 500 km.',
    timestamp: '1 hour ago',
    read: true,
  },
  {
    id: '5',
    type: 'success',
    title: 'System Health Good',
    message: 'All systems operational. No issues detected.',
    timestamp: '2 hours ago',
    read: true,
  },
];

export const EnhancedAlerts: React.FC = () => {
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const dismissAlert = (id: string) => {
    setAlerts(alerts.filter(a => a.id !== id));
  };

  const markAsRead = (id: string) => {
    setAlerts(alerts.map(a => a.id === id ? { ...a, read: true } : a));
  };

  const getAlertIcon = (type: Alert['type']) => {
    switch (type) {
      case 'critical':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'info':
        return <Info className="h-5 w-5 text-blue-500" />;
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
    }
  };

  const getAlertBg = (type: Alert['type']) => {
    switch (type) {
      case 'critical':
        return 'bg-white dark:bg-red-900/10 border-l-4 border-white';
      case 'warning':
        return 'bg-white dark:bg-yellow-900/10 border-l-4 border-white';
      case 'info':
        return 'bg-white dark:bg-blue-900/10 border-l-4 border-white';
      case 'success':
        return 'bg-white dark:bg-green-900/10 border-l-4 border-white';
    }
  };

  const unreadCount = alerts.filter(a => !a.read).length;
  const criticalCount = alerts.filter(a => a.type === 'critical').length;
  const warningCount = alerts.filter(a => a.type === 'warning').length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-red-600">{criticalCount}</p>
              <p className="text-sm text-muted-foreground">Critical</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-yellow-600">{warningCount}</p>
              <p className="text-sm text-muted-foreground">Warnings</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-600">{unreadCount}</p>
              <p className="text-sm text-muted-foreground">Unread</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-3xl font-bold text-green-600">{alerts.length}</p>
              <p className="text-sm text-muted-foreground">Total</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Real-time Alerts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-4 rounded-lg ${getAlertBg(alert.type)} transition-all ${
                  alert.read ? 'opacity-75' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    {getAlertIcon(alert.type)}
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-sm">{alert.title}</h3>
                        {!alert.read && (
                          <Badge variant="default" className="text-xs">New</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{alert.message}</p>
                      <p className="text-xs text-muted-foreground mt-2">{alert.timestamp}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => dismissAlert(alert.id)}
                    className="text-muted-foreground hover:text-foreground transition"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Alert Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
              <span className="text-sm">Total Alerts (24h)</span>
              <span className="font-medium">24</span>
            </div>
            <div className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
              <span className="text-sm">Critical Events</span>
              <span className="font-medium text-red-600">3</span>
            </div>
            <div className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
              <span className="text-sm">Warnings</span>
              <span className="font-medium text-yellow-600">8</span>
            </div>
            <div className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded">
              <span className="text-sm">Resolution Time (avg)</span>
              <span className="font-medium">12 min</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};