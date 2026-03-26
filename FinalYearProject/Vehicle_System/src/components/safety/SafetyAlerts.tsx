import { AlertTriangle, Shield, Eye, Brain, Zap } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface SafetyAlert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  title: string;
  description: string;
  timestamp: Date;
  iconName: string;
}

interface SafetyAlertsProps {
  alerts: SafetyAlert[];
  driverScore: number;
  collisionRisk: number;
}

export const SafetyAlerts = ({ alerts, driverScore, collisionRisk }: SafetyAlertsProps) => {
  const getAlertVariant = (type: string) => {
    switch (type) {
      case 'critical': return 'destructive';
      case 'warning': return 'default';
      case 'info': return 'secondary';
      default: return 'default';
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-success';
    if (score >= 70) return 'text-warning';
    return 'text-destructive';
  };

  const getRiskColor = (risk: number) => {
    if (risk <= 30) return 'text-success';
    if (risk <= 60) return 'text-warning';
    return 'text-destructive';
  };

  const getIcon = (iconName: string) => {
    const iconProps = { className: "h-4 w-4" };
    switch (iconName) {
      case 'AlertTriangle': return <AlertTriangle {...iconProps} />;
      case 'Eye': return <Eye {...iconProps} />;
      case 'Shield': return <Shield {...iconProps} />;
      case 'Zap': return <Zap {...iconProps} />;
      default: return <AlertTriangle {...iconProps} />;
    }
  };

  return (
    <div className="space-y-4">
      {/* Safety Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="dashboard-widget">
          <div className="flex items-center space-x-3">
            <Shield className="h-6 w-6 text-primary" />
            <div>
              <div className={`text-2xl font-bold ${getScoreColor(driverScore)}`}>
                {driverScore}
              </div>
              <div className="text-sm text-muted-foreground">Driver Score</div>
            </div>
          </div>
          <div className="mt-2 w-full bg-white rounded-full h-2">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${
                driverScore >= 90 ? 'bg-success' : driverScore >= 70 ? 'bg-warning' : 'bg-destructive'
              }`}
              style={{ width: `${driverScore}%` }}
            />
          </div>
        </Card>

        <Card className="dashboard-widget">
          <div className="flex items-center space-x-3">
            <AlertTriangle className={`h-6 w-6 ${getRiskColor(collisionRisk)}`} />
            <div>
              <div className={`text-2xl font-bold ${getRiskColor(collisionRisk)}`}>
                {collisionRisk}%
              </div>
              <div className="text-sm text-muted-foreground">Collision Risk</div>
            </div>
          </div>
          <div className="flex items-center mt-1">
            <div className={`status-indicator ${getRiskColor(collisionRisk)}`} />
            <span className="ml-2 text-xs text-muted-foreground">
              {collisionRisk <= 30 ? 'Low Risk' : collisionRisk <= 60 ? 'Medium Risk' : 'High Risk'}
            </span>
          </div>
        </Card>

        <Card className="dashboard-widget">
          <div className="flex items-center space-x-3">
            <Brain className="h-6 w-6 text-primary" />
            <div>
              <div className="text-2xl font-bold text-primary">AI</div>
              <div className="text-sm text-muted-foreground">Active</div>
            </div>
          </div>
          <div className="flex items-center mt-1">
            <div className="status-indicator bg-success" />
            <span className="ml-2 text-xs text-muted-foreground">
              Safety Systems Online
            </span>
          </div>
        </Card>
      </div>

      {/* Active Alerts */}
      <Card className="dashboard-widget">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Safety Alerts</h3>
          <Badge variant="outline" className="text-xs">
            {alerts.filter(alert => alert.type === 'critical').length} Critical
          </Badge>
        </div>
        
        <div className="space-y-3 max-h-64 overflow-y-auto">
          {alerts.length > 0 ? (
            alerts.map((alert) => (
              <Alert key={alert.id} variant={getAlertVariant(alert.type) as any}>
                <div className="flex items-start space-x-3">
                  {getIcon(alert.iconName)}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-sm">{alert.title}</h4>
                      <span className="text-xs text-muted-foreground">
                        {alert.timestamp.toLocaleTimeString()}
                      </span>
                    </div>
                    <AlertDescription className="text-xs mt-1">
                      {alert.description}
                    </AlertDescription>
                  </div>
                </div>
              </Alert>
            ))
          ) : (
            <div className="text-center py-6 text-muted-foreground">
              <Shield className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">All safety systems operational</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};