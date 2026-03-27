import { Heart, Wrench, TrendingUp, Calendar, Activity } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

interface HealthData {
  engineHealth: number;
  brakeHealth: number;
  tireHealth: number;
  transmissionHealth: number;
  nextMaintenance: number; // days
  maintenanceAlerts: string[];
}

interface HealthMonitoringProps {
  healthData: HealthData;
}

export const HealthMonitoring = ({ healthData }: HealthMonitoringProps) => {
  const getHealthColor = (health: number) => {
    if (health >= 85) return 'success';
    if (health >= 60) return 'warning';
    return 'destructive';
  };

  const getHealthText = (health: number) => {
    if (health >= 85) return 'Excellent';
    if (health >= 60) return 'Fair';
    return 'Poor';
  };

  const healthSystems = [
    { name: 'Engine', value: healthData.engineHealth, icon: Activity },
    { name: 'Brakes', value: healthData.brakeHealth, icon: Wrench },
    { name: 'Tires', value: healthData.tireHealth, icon: TrendingUp },
    { name: 'Transmission', value: healthData.transmissionHealth, icon: Heart },
  ];

  const overallHealth = Math.round(
    (healthData.engineHealth + healthData.brakeHealth + 
     healthData.tireHealth + healthData.transmissionHealth) / 4
  );

  return (
    <div className="space-y-4">
      {/* Overall Health Score */}
      <Card className="dashboard-widget">
        <div className="text-center mb-4">
          <div className={`text-4xl font-bold glow-text ${
            overallHealth >= 85 ? 'text-success' : 
            overallHealth >= 60 ? 'text-warning' : 'text-destructive'
          }`}>
            {overallHealth}%
          </div>
          <div className="text-sm text-muted-foreground">Overall Vehicle Health</div>
          <Badge variant="outline" className="mt-2">
            {getHealthText(overallHealth)}
          </Badge>
        </div>
        
        <div className="w-full bg-white rounded-full h-3">
          <div 
            className={`h-full rounded-full transition-all duration-700 ${
              overallHealth >= 85 ? 'bg-success' : 
              overallHealth >= 60 ? 'bg-warning' : 'bg-destructive'
            }`}
            style={{ width: `${overallHealth}%` }}
          />
        </div>
      </Card>

      {/* System Health Breakdown */}
      <Card className="dashboard-widget">
        <h3 className="text-lg font-semibold mb-4">System Health</h3>
        <div className="space-y-4">
          {healthSystems.map((system) => {
            const Icon = system.icon;
            const color = getHealthColor(system.value);
            return (
              <div key={system.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon className={`h-4 w-4 text-${color}`} />
                    <span className="text-sm font-medium">{system.name}</span>
                  </div>
                  <span className={`text-sm font-bold text-${color}`}>
                    {system.value}%
                  </span>
                </div>
                <Progress 
                  value={system.value} 
                  className="h-2"
                />
              </div>
            );
          })}
        </div>
      </Card>

      {/* Maintenance Schedule */}
      <Card className="dashboard-widget">
        <div className="flex items-center space-x-2 mb-4">
          <Calendar className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold">Maintenance</h3>
        </div>
        
        <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-100/50 dark:bg-gray-800/50 rounded-lg">
            <div>
              <div className="text-sm font-medium">Next Service</div>
              <div className="text-xs text-muted-foreground">Regular maintenance</div>
            </div>
            <div className={`text-right ${
              healthData.nextMaintenance <= 7 ? 'text-destructive' :
              healthData.nextMaintenance <= 30 ? 'text-warning' : 'text-success'
            }`}>
              <div className="font-bold">{healthData.nextMaintenance}</div>
              <div className="text-xs">days</div>
            </div>
          </div>

          {healthData.maintenanceAlerts.length > 0 && (
            <div className="space-y-2">
              <div className="text-sm font-medium text-warning">Pending Items:</div>
              {healthData.maintenanceAlerts.map((alert, index) => (
                <div key={index} className="text-xs text-muted-foreground p-2 bg-warning/10 rounded border-l-2 border-warning">
                  {alert}
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};