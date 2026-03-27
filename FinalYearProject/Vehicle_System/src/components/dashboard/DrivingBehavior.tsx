import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { AlertTriangle, TrendingUp, Shield } from 'lucide-react';

const behaviorData = [
  { category: 'Acceleration', value: 65 },
  { category: 'Braking', value: 78 },
  { category: 'Cornering', value: 72 },
  { category: 'Speed Control', value: 81 },
  { category: 'Safety', value: 88 },
];

const riskScores = [
  { time: '1st hour', score: 15 },
  { time: '2nd hour', score: 12 },
  { time: '3rd hour', score: 18 },
  { time: '4th hour', score: 10 },
  { time: '5th hour', score: 22 },
];

const eventLog = [
  { type: 'Hard Braking', time: '14:32', severity: 'medium', icon: '🛑' },
  { type: 'Rapid Acceleration', time: '14:45', severity: 'low', icon: '⚡' },
  { type: 'Sharp Turn', time: '14:58', severity: 'medium', icon: '🔄' },
  { type: 'Speed Warning', time: '15:12', severity: 'high', icon: '⚠️' },
];

export const DrivingBehavior: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Driver Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">82/100</div>
            <p className="text-xs text-muted-foreground mt-1">Excellent driving</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Risk Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-yellow-600 dark:text-yellow-400">4</div>
            <p className="text-xs text-muted-foreground mt-1">Last 24 hours</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Safety Rating</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600 dark:text-green-400">A+</div>
            <p className="text-xs text-muted-foreground mt-1">Above average</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Driving Behavior Profile</CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center">
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={behaviorData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="category" />
              <PolarRadiusAxis />
              <Radar name="Score" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
            </RadarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Risk Assessment Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={riskScores}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="score" fill="#ef4444" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <AlertTriangle className="h-5 w-5 mr-2 text-orange-500" />
            Recent Events
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {eventLog.map((event, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 rounded-lg border hover:bg-gray-100 dark:hover:bg-gray-800 transition">
                <div className="flex items-center space-x-3">
                  <span className="text-xl">{event.icon}</span>
                  <div>
                    <p className="font-medium text-sm">{event.type}</p>
                    <p className="text-xs text-muted-foreground">{event.time}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  event.severity === 'high' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                  event.severity === 'medium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                  'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                }`}>
                  {event.severity.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Shield className="h-5 w-5 mr-2 text-green-500" />
            Safety Tips
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="p-3 bg-white dark:bg-blue-900/20 rounded-lg border-l-4 border-white">
            <p className="font-medium text-sm">Smooth Acceleration</p>
            <p className="text-xs text-muted-foreground mt-1">Gradual speed changes improve fuel efficiency by 10-15%</p>
          </div>
          <div className="p-3 bg-white dark:bg-green-900/20 rounded-lg border-l-4 border-white">
            <p className="font-medium text-sm">Maintain Safe Distance</p>
            <p className="text-xs text-muted-foreground mt-1">Your following distance is excellent, reducing accident risk</p>
          </div>
          <div className="p-3 bg-white dark:bg-orange-900/20 rounded-lg border-l-4 border-white">
            <p className="font-medium text-sm">Reduce Cornering Speed</p>
            <p className="text-xs text-muted-foreground mt-1">Sharp turns detected. Lower speed by 10-15% on curves</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};