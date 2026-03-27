import { useEffect, useState } from "react";
import { SpeedometerGauge } from "@/components/dashboard/SpeedometerGauge";
import { RPMGauge } from "@/components/dashboard/RPMGauge";
import { VehicleStatus } from "@/components/dashboard/VehicleStatus";
import { MediaPlayer } from "@/components/dashboard/MediaPlayer";
import { ClimateControl } from "@/components/dashboard/ClimateControl";
import { MiniMap } from "@/components/dashboard/MiniMap";
import { TripStatistics } from "@/components/dashboard/TripStatistics";
import { PerformanceMetrics } from "@/components/dashboard/PerformanceMetrics";
import { DrivingBehavior } from "@/components/dashboard/DrivingBehavior";
import { EnhancedAlerts } from "@/components/dashboard/EnhancedAlerts";
import { SafetyAlerts } from "@/components/safety/SafetyAlerts";
import { HealthMonitoring } from "@/components/health/HealthMonitoring";
import { AIInsights } from "@/components/ai/AIInsights";
import { useVehicleData } from "@/hooks/useVehicleData";
import { useSafetyAndHealth } from "@/hooks/useSafetyAndHealth";
import { useTheme } from "@/context/ThemeContext";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Play,
  Pause,
  RotateCcw,
  Shield,
  Heart,
  Brain,
  Moon,
  Sun,
  BarChart3,
  TrendingUp,
  AlertTriangle,
  Activity,
  User,
} from "lucide-react";
import {
  UserProfileDialog,
  USER_PROFILE_STORAGE_KEY,
  ACTIVE_EMAIL_STORAGE_KEY,
  type UserProfile,
} from "@/components/auth/UserProfileDialog";
import { cn } from "@/lib/utils";

const Index = () => {
  const { data, isSimulating, toggleSimulation, resetTrip } = useVehicleData();
  const safetyAndHealth = useSafetyAndHealth(isSimulating, data.speed, data.rpm);
  const { theme, toggleTheme } = useTheme();
  const [dateTime, setDateTime] = useState<string>("");
  const [profileOpen, setProfileOpen] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    const formatDateTime = () => {
      const now = new Date();
      const parts = now.toLocaleString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "2-digit",
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
        timeZone: "Asia/Kolkata",
      });

      // Parts will look like: "Friday, 27 March 2026 at 3:49 PM" or similar.
      // We normalize to: "FRIDAY, 27 March 2026, 3:49 PM".
      const [dayPart, rest] = parts.split(",", 2);
      const upperDay = dayPart?.toUpperCase() ?? "";
      const afterDay = rest ? rest.trim().replace(" at ", ", ") : "";
      return `${upperDay}, ${afterDay}`;
    };

    setDateTime(formatDateTime());
    const interval = setInterval(() => {
      setDateTime(formatDateTime());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    try {
      const activeEmail = window.localStorage.getItem(ACTIVE_EMAIL_STORAGE_KEY);
      if (!activeEmail) {
        setUserName(null);
        return;
      }

      const stored = window.localStorage.getItem(USER_PROFILE_STORAGE_KEY);
      if (!stored) return;

      const parsed = JSON.parse(stored) as UserProfile;
      if (parsed?.name) setUserName(parsed.name);
    } catch {
      // ignore parse errors
    }
  }, []);

  return (
    <div
      className={cn(
        "min-h-screen p-6 transition-colors",
        theme === "light"
          ? "bg-gradient-to-b from-sky-50 via-slate-50 to-slate-100 text-slate-900"
          : "bg-background text-foreground"
      )}
    >
      {/* Enhanced Header with Theme Toggle */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-primary glow-text">
            AI-Driven IoT Framework for Vehicle Safety and Health Monitoring System.
          </h1>
          <p className="text-muted-foreground">Powered By Swetha Prabakaran</p>
        </div>
        <div className="flex flex-col items-end gap-3">
          <span className="text-xs sm:text-sm text-muted-foreground">
            {dateTime}
          </span>
          <div className="flex items-center flex-wrap justify-end gap-3">
          <Button
            onClick={toggleTheme}
            variant="outline"
            size="sm"
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </Button>
          <Button
            onClick={resetTrip}
            variant="outline"
            size="sm"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset
          </Button>
          <Button
            onClick={toggleSimulation}
            variant={isSimulating ? "destructive" : "default"}
            size="sm"
          >
            {isSimulating ? (
              <>
                <Pause className="h-4 w-4 mr-2" />
                Stop
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-2" />
                Start
              </>
            )}
          </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setProfileOpen(true)}
              title="Open user profile"
            >
              <User className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">
                {userName ? userName : "Profile"}
              </span>
            </Button>
          </div>
        </div>
      </div>

      {/* Enhanced Dashboard with All Features */}
      <Tabs defaultValue="dashboard" className="w-full">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-9 mb-6">
          <TabsTrigger value="dashboard" className="flex items-center space-x-1">
            <Activity className="h-4 w-4" />
            <span className="hidden sm:inline">Dashboard</span>
          </TabsTrigger>
          <TabsTrigger value="trip" className="flex items-center space-x-1">
            <BarChart3 className="h-4 w-4" />
            <span className="hidden sm:inline">Trip Starts</span>
          </TabsTrigger>
          <TabsTrigger value="performance" className="flex items-center space-x-1">
            <TrendingUp className="h-4 w-4" />
            <span className="hidden sm:inline">Performance</span>
          </TabsTrigger>
          <TabsTrigger value="behavior" className="flex items-center space-x-1">
            <Activity className="h-4 w-4" />
            <span className="hidden sm:inline">Behavior</span>
          </TabsTrigger>
          <TabsTrigger value="alerts" className="flex items-center space-x-1">
            <AlertTriangle className="h-4 w-4" />
            <span className="hidden sm:inline">Alerts</span>
          </TabsTrigger>
          <TabsTrigger value="safety" className="flex items-center space-x-1">
            <Shield className="h-4 w-4" />
            <span className="hidden sm:inline">Safety</span>
          </TabsTrigger>
          <TabsTrigger value="health" className="flex items-center space-x-1">
            <Heart className="h-4 w-4" />
            <span className="hidden sm:inline">Health</span>
          </TabsTrigger>
          <TabsTrigger value="ai" className="flex items-center space-x-1">
            <Brain className="h-4 w-4" />
            <span className="hidden sm:inline">AI Insights</span>
          </TabsTrigger>
        </TabsList>

        {/* Main Dashboard */}
        <TabsContent value="dashboard" className="space-y-6 mt-6">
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

        {/* Trip Statistics */}
        <TabsContent value="trip" className="mt-6">
          <TripStatistics tripDistance={data.tripDistance} />
        </TabsContent>

        {/* Performance Metrics */}
        <TabsContent value="performance" className="mt-6">
          <PerformanceMetrics />
        </TabsContent>

        {/* Driving Behavior */}
        <TabsContent value="behavior" className="mt-6">
          <DrivingBehavior />
        </TabsContent>

        {/* Enhanced Alerts */}
        <TabsContent value="alerts" className="mt-6">
          <EnhancedAlerts />
        </TabsContent>

        {/* Safety Alerts */}
        <TabsContent value="safety" className="mt-6">
          <SafetyAlerts
            alerts={safetyAndHealth.safetyAlerts}
            driverScore={safetyAndHealth.driverScore}
            collisionRisk={safetyAndHealth.collisionRisk}
          />
        </TabsContent>

        {/* Health Monitoring */}
        <TabsContent value="health" className="mt-6">
          <HealthMonitoring healthData={safetyAndHealth.healthData} />
        </TabsContent>

        {/* AI Insights */}
        <TabsContent value="ai" className="mt-6">
          <AIInsights
            insights={safetyAndHealth.aiInsights}
            drivingEfficiency={safetyAndHealth.drivingEfficiency}
            fuelEfficiency={safetyAndHealth.fuelEfficiency}
            predictiveAlerts={safetyAndHealth.predictiveAlerts}
          />
        </TabsContent>
      </Tabs>

      {/* Enhanced Footer */}
      <div className="mt-8 p-4 rounded-lg bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border text-center text-sm">
        <p className="font-medium mb-2">🚀 Vehicle Monitoring System - Real-time Analysis Active</p>
        <div className="flex items-center justify-center space-x-6 flex-wrap gap-2">
          <div className="flex items-center space-x-1">
            <div className={`w-2 h-2 rounded-full ${isSimulating ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
            <span className="text-xs">Simulation {isSimulating ? 'Active' : 'Inactive'}</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-xs">IoT Sensors Online</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs">AI Analysis Active</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
            <span className="text-xs">Safety Monitor</span>
          </div>
        </div>
      </div>
      <UserProfileDialog
        open={profileOpen}
        onOpenChange={setProfileOpen}
        onProfileUpdated={setUserName}
      />
    </div>
  );
};

export default Index;