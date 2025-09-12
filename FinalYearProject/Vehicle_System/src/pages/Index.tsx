import { SpeedometerGauge } from '@/components/dashboard/SpeedometerGauge';
import { RPMGauge } from '@/components/dashboard/RPMGauge';
import { VehicleStatus } from '@/components/dashboard/VehicleStatus';
import { MediaPlayer } from '@/components/dashboard/MediaPlayer';
import { ClimateControl } from '@/components/dashboard/ClimateControl';
import { MiniMap } from '@/components/dashboard/MiniMap';
import { SafetyAlerts } from '@/components/safety/SafetyAlerts';
import { HealthMonitoring } from '@/components/health/HealthMonitoring';
import { AIInsights } from '@/components/ai/AIInsights';
import { useVehicleData } from '@/hooks/useVehicleData';
import { useSafetyAndHealth } from '@/hooks/useSafetyAndHealth';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Play, Pause, RotateCcw, Shield, Heart, Brain } from 'lucide-react';

const Index = () => {
  const { data, isSimulating, toggleSimulation, resetTrip } = useVehicleData();
  const safetyAndHealth = useSafetyAndHealth(isSimulating, data.speed, data.rpm);

  return (
    <div className="min-h-screen bg-background p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-primary glow-text">
            AI- Based Vehicle Safety & Health Monitoring System.
          </h1>
          <p className="text-muted-foreground">Intelligent Safety & Health Monitoring System</p>
        </div>
        <div className="flex items-center space-x-4">
          <Button
            onClick={resetTrip}
            variant="outline"
            size="sm"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset Trip
          </Button>
          <Button
            onClick={toggleSimulation}
            variant={isSimulating ? "destructive" : "default"}
            size="sm"
          >
            {isSimulating ? (
              <>
                <Pause className="h-4 w-4 mr-2" />
                Stop Simulation
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-2" />
                Start Simulation
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Enhanced Dashboard with Safety & Health Monitoring */}
      <Tabs defaultValue="dashboard" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="dashboard" className="flex items-center space-x-2">
            <div>Dashboard</div>
          </TabsTrigger>
          <TabsTrigger value="safety" className="flex items-center space-x-2">
            <Shield className="h-4 w-4" />
            <div>Safety</div>
          </TabsTrigger>
          <TabsTrigger value="health" className="flex items-center space-x-2">
            <Heart className="h-4 w-4" />
            <div>Health</div>
          </TabsTrigger>
          <TabsTrigger value="ai" className="flex items-center space-x-2">
            <Brain className="h-4 w-4" />
            <div>AI Insights</div>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6 mt-6">
          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Primary Gauges */}
            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex justify-center">
                <SpeedometerGauge speed={data.speed} />
              </div>
              <div className="flex justify-center">
                <RPMGauge rpm={data.rpm} />
              </div>
            </div>

            {/* Navigation */}
            <div className="lg:col-span-4">
              <MiniMap />
            </div>

            {/* Vehicle Status */}
            <div className="lg:col-span-12">
              <VehicleStatus
                fuelLevel={data.fuelLevel}
                batteryLevel={data.batteryLevel}
                temperature={data.temperature}
                odometer={data.odometer}
                tripDistance={data.tripDistance}
              />
            </div>

            {/* Controls */}
            <div className="lg:col-span-6">
              <MediaPlayer />
            </div>
            
            <div className="lg:col-span-6">
              <ClimateControl />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="safety" className="mt-6">
          <SafetyAlerts
            alerts={safetyAndHealth.safetyAlerts}
            driverScore={safetyAndHealth.driverScore}
            collisionRisk={safetyAndHealth.collisionRisk}
          />
        </TabsContent>

        <TabsContent value="health" className="mt-6">
          <HealthMonitoring healthData={safetyAndHealth.healthData} />
        </TabsContent>

        <TabsContent value="ai" className="mt-6">
          <AIInsights
            insights={safetyAndHealth.aiInsights}
            drivingEfficiency={safetyAndHealth.drivingEfficiency}
            fuelEfficiency={safetyAndHealth.fuelEfficiency}
            predictiveAlerts={safetyAndHealth.predictiveAlerts}
          />
        </TabsContent>
      </Tabs>

      {/* Enhanced Footer with AI Status */}
      <div className="mt-8 text-center text-xs text-muted-foreground">
        <p>AI & IoT Vehicle Safety & Health Monitoring System - Real-time analysis active</p>
        <div className="flex items-center justify-center space-x-6 mt-2">
          <div className="flex items-center space-x-1">
            <div className={`status-indicator ${isSimulating ? 'bg-success' : 'bg-muted'}`} />
            <span>Simulation {isSimulating ? 'Active' : 'Stopped'}</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="status-indicator bg-primary" />
            <span>IoT Sensors Online</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="status-indicator bg-success" />
            <span>AI Analysis Active</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="status-indicator bg-warning" />
            <span>Safety Monitor</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
