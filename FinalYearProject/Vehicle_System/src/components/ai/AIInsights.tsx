import { Brain, TrendingUp, Route, Zap, Target, BarChart3 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface AIInsight {
  id: string;
  type: 'prediction' | 'optimization' | 'behavior' | 'efficiency';
  title: string;
  description: string;
  confidence: number;
  impact: 'high' | 'medium' | 'low';
}

interface AIInsightsProps {
  insights: AIInsight[];
  drivingEfficiency: number;
  fuelEfficiency: number;
  predictiveAlerts: string[];
}

export const AIInsights = ({ 
  insights, 
  drivingEfficiency, 
  fuelEfficiency, 
  predictiveAlerts 
}: AIInsightsProps) => {
  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'default';
    }
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'prediction': return <Brain className="h-4 w-4" />;
      case 'optimization': return <TrendingUp className="h-4 w-4" />;
      case 'behavior': return <Target className="h-4 w-4" />;
      case 'efficiency': return <Zap className="h-4 w-4" />;
      default: return <BarChart3 className="h-4 w-4" />;
    }
  };

  return (
    <Card className="dashboard-widget">
      <div className="flex items-center space-x-2 mb-4">
        <Brain className="h-5 w-5 text-primary glow-text" />
        <h3 className="text-lg font-semibold">AI Insights</h3>
        <Badge variant="outline" className="text-xs">
          Powered by ML
        </Badge>
      </div>

      <Tabs defaultValue="insights" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="insights">Insights</TabsTrigger>
          <TabsTrigger value="efficiency">Efficiency</TabsTrigger>
          <TabsTrigger value="predictions">Predictions</TabsTrigger>
        </TabsList>

        <TabsContent value="insights" className="space-y-3 mt-4">
          {insights.map((insight) => (
            <div key={insight.id} className="p-3 border border-border rounded-lg">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  {getInsightIcon(insight.type)}
                  <span className="text-sm font-medium">{insight.title}</span>
                </div>
                <Badge variant={getImpactColor(insight.impact) as any} className="text-xs">
                  {insight.impact}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mb-2">{insight.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Confidence</span>
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-muted rounded-full h-1.5">
                    <div 
                      className="h-full bg-primary rounded-full transition-all duration-500"
                      style={{ width: `${insight.confidence}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono">{insight.confidence}%</span>
                </div>
              </div>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="efficiency" className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className={`text-2xl font-bold ${
                drivingEfficiency >= 80 ? 'text-success' : 
                drivingEfficiency >= 60 ? 'text-warning' : 'text-destructive'
              }`}>
                {drivingEfficiency}%
              </div>
              <div className="text-xs text-muted-foreground">Driving Efficiency</div>
              <div className="w-full bg-muted rounded-full h-2 mt-2">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    drivingEfficiency >= 80 ? 'bg-success' : 
                    drivingEfficiency >= 60 ? 'bg-warning' : 'bg-destructive'
                  }`}
                  style={{ width: `${drivingEfficiency}%` }}
                />
              </div>
            </div>
            
            <div className="text-center">
              <div className={`text-2xl font-bold ${
                fuelEfficiency >= 30 ? 'text-success' : 
                fuelEfficiency >= 25 ? 'text-warning' : 'text-destructive'
              }`}>
                {fuelEfficiency}
              </div>
              <div className="text-xs text-muted-foreground">MPG Average</div>
              <div className="w-full bg-muted rounded-full h-2 mt-2">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    fuelEfficiency >= 30 ? 'bg-success' : 
                    fuelEfficiency >= 25 ? 'bg-warning' : 'bg-destructive'
                  }`}
                  style={{ width: `${(fuelEfficiency / 40) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm font-medium">AI Recommendations</h4>
            <div className="space-y-1 text-xs text-muted-foreground">
              <p>• Maintain consistent speed to improve fuel efficiency by 8%</p>
              <p>• Reduce acceleration by 15% to optimize energy consumption</p>
              <p>• Consider alternative route to save 12 minutes</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="predictions" className="space-y-3 mt-4">
          {predictiveAlerts.length > 0 ? (
            predictiveAlerts.map((alert, index) => (
              <div key={index} className="p-3 bg-primary/10 border border-primary/20 rounded-lg">
                <div className="flex items-center space-x-2 mb-1">
                  <Brain className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Predictive Alert</span>
                </div>
                <p className="text-xs text-muted-foreground">{alert}</p>
              </div>
            ))
          ) : (
            <div className="text-center py-6 text-muted-foreground">
              <Brain className="h-8 w-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No predictions at this time</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </Card>
  );
};