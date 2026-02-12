import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Clock, Gauge } from 'lucide-react';

interface TripStats {
  distance: number;
  duration: number;
  avgSpeed: number;
  maxSpeed: number;
  fuelConsumed: number;
  co2Emissions: number;
}

const mockTripData = [
  { time: '0:00', speed: 0, rpm: 800, temp: 70 },
  { time: '0:15', speed: 45, rpm: 2200, temp: 85 },
  { time: '0:30', speed: 65, rpm: 3200, temp: 90 },
  { time: '0:45', speed: 80, rpm: 4000, temp: 95 },
  { time: '1:00', speed: 75, rpm: 3800, temp: 98 },
  { time: '1:15', speed: 60, rpm: 2800, temp: 92 },
  { time: '1:30', speed: 45, rpm: 2200, temp: 88 },
  { time: '1:45', speed: 30, rpm: 1800, temp: 82 },
];

const fuelData = [
  { time: '0:00', fuel: 100, battery: 100 },
  { time: '15m', fuel: 98, battery: 98 },
  { time: '30m', fuel: 95, battery: 96 },
  { time: '45m', fuel: 91, battery: 94 },
  { time: '1:00', fuel: 87, battery: 92 },
  { time: '1:15', fuel: 82, battery: 89 },
  { time: '1:30', fuel: 78, battery: 86 },
];

export const TripStatistics: React.FC = () => {
  const tripStats: TripStats = {
    distance: 42.5,
    duration: 1.75,
    avgSpeed: 58.2,
    maxSpeed: 120.5,
    fuelConsumed: 3.2,
    co2Emissions: 8.3,
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center">
              <Clock className="h-4 w-4 mr-2" />
              Trip Duration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{tripStats.duration.toFixed(2)}h</div>
            <p className="text-xs text-muted-foreground mt-1">Total time</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center">
              <TrendingUp className="h-4 w-4 mr-2" />
              Total Distance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{tripStats.distance}km</div>
            <p className="text-xs text-muted-foreground mt-1">Distance covered</p>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center">
              <Gauge className="h-4 w-4 mr-2" />
              Avg Speed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{tripStats.avgSpeed}km/h</div>
            <p className="text-xs text-muted-foreground mt-1">Average speed</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Performance Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockTripData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="speed" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="rpm" stroke="#ef4444" strokeWidth={2} />
              <Line type="monotone" dataKey="temp" stroke="#f59e0b" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Fuel & Battery Consumption</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={fuelData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="fuel" fill="#3b82f6" />
              <Bar dataKey="battery" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-2xl font-bold">{tripStats.maxSpeed}</p>
              <p className="text-sm text-muted-foreground">Max Speed (km/h)</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-2xl font-bold">{tripStats.fuelConsumed}</p>
              <p className="text-sm text-muted-foreground">Fuel Used (L)</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-2xl font-bold">{tripStats.co2Emissions}</p>
              <p className="text-sm text-muted-foreground">CO2 Emissions (kg)</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
