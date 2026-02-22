import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertCircle, CheckCircle, Clock, TrendingUp, Activity, Zap } from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const responseTimeData = [
  { time: '00:00', responseTime: 4.2, incidents: 12 },
  { time: '02:00', responseTime: 3.8, incidents: 15 },
  { time: '04:00', responseTime: 2.9, incidents: 8 },
  { time: '06:00', responseTime: 3.5, incidents: 14 },
  { time: '08:00', responseTime: 3.1, incidents: 22 },
  { time: '10:00', responseTime: 2.7, incidents: 18 },
  { time: '12:00', responseTime: 3.2, incidents: 25 },
  { time: '14:00', responseTime: 2.8, incidents: 20 },
  { time: '16:00', responseTime: 3.4, incidents: 19 },
  { time: '18:00', responseTime: 3.6, incidents: 23 },
  { time: '20:00', responseTime: 4.1, incidents: 17 },
  { time: '22:00', responseTime: 3.9, incidents: 16 }
];

const incidentTypeData = [
  { name: 'Brute Force', value: 245, color: '#ef4444' },
  { name: 'Privilege Escalation', value: 128, color: '#f59e0b' },
  { name: 'Data Exfiltration', value: 87, color: '#dc2626' },
  { name: 'Malware Detection', value: 156, color: '#f97316' },
  { name: 'Anomalous Activity', value: 203, color: '#ea580c' }
];

const severityData = [
  { name: 'Critical', value: 45, fill: '#dc2626' },
  { name: 'High', value: 128, fill: '#ef4444' },
  { name: 'Medium', value: 234, fill: '#f59e0b' },
  { name: 'Low', value: 412, fill: '#10b981' }
];

const responseEffectivenessData = [
  { hour: '00:00', effectiveness: 92, falsePositives: 8 },
  { hour: '02:00', effectiveness: 94, falsePositives: 6 },
  { hour: '04:00', effectiveness: 96, falsePositives: 4 },
  { hour: '06:00', effectiveness: 93, falsePositives: 7 },
  { hour: '08:00', effectiveness: 95, falsePositives: 5 },
  { hour: '10:00', effectiveness: 97, falsePositives: 3 },
  { hour: '12:00', effectiveness: 94, falsePositives: 6 },
  { hour: '14:00', effectiveness: 96, falsePositives: 4 },
  { hour: '16:00', effectiveness: 93, falsePositives: 7 },
  { hour: '18:00', effectiveness: 92, falsePositives: 8 },
  { hour: '20:00', effectiveness: 91, falsePositives: 9 },
  { hour: '22:00', effectiveness: 93, falsePositives: 7 }
];

export default function AdvancedDashboard() {
  const metrics = [
    {
      label: 'Total Incidents',
      value: '1,247',
      change: '+12%',
      icon: <Activity className="w-6 h-6" />,
      color: 'text-blue-400'
    },
    {
      label: 'Avg Response Time',
      value: '3.2 min',
      change: '-18%',
      icon: <Clock className="w-6 h-6" />,
      color: 'text-green-400'
    },
    {
      label: 'Resolution Rate',
      value: '98%',
      change: '+2%',
      icon: <CheckCircle className="w-6 h-6" />,
      color: 'text-emerald-400'
    },
    {
      label: 'False Positive Rate',
      value: '5.2%',
      change: '-3.1%',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'text-amber-400'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-4">
          <h1 className="text-2xl font-bold text-white">Advanced Dashboard</h1>
          <p className="text-slate-400 text-sm">Real-time incident analytics and response metrics</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {metrics.map((metric, index) => (
            <Card key={index} className="bg-slate-900 border-slate-800">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-slate-400 mb-1">{metric.label}</p>
                    <p className="text-3xl font-bold text-white">{metric.value}</p>
                    <p className="text-xs text-green-400 mt-1">{metric.change} from last 24h</p>
                  </div>
                  <div className={metric.color}>{metric.icon}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Response Time Trend */}
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Response Time Trend</CardTitle>
              <CardDescription className="text-slate-400">Average response time per hour (last 24h)</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={responseTimeData}>
                  <defs>
                    <linearGradient id="colorResponseTime" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="time" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #475569',
                      borderRadius: '8px'
                    }}
                    labelStyle={{ color: '#e2e8f0' }}
                  />
                  <Area
                    type="monotone"
                    dataKey="responseTime"
                    stroke="#3b82f6"
                    fillOpacity={1}
                    fill="url(#colorResponseTime)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Incidents by Type */}
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Incidents by Type</CardTitle>
              <CardDescription className="text-slate-400">Distribution of incident types (last 24h)</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={incidentTypeData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {incidentTypeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #475569',
                      borderRadius: '8px'
                    }}
                    labelStyle={{ color: '#e2e8f0' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Second Row Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Severity Distribution */}
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Severity Distribution</CardTitle>
              <CardDescription className="text-slate-400">Incidents by severity level</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={severityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #475569',
                      borderRadius: '8px'
                    }}
                    labelStyle={{ color: '#e2e8f0' }}
                  />
                  <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Effectiveness vs False Positives */}
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Response Effectiveness</CardTitle>
              <CardDescription className="text-slate-400">Effectiveness rate vs false positives</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={responseEffectivenessData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="hour" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1e293b',
                      border: '1px solid #475569',
                      borderRadius: '8px'
                    }}
                    labelStyle={{ color: '#e2e8f0' }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="effectiveness"
                    stroke="#10b981"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="falsePositives"
                    stroke="#ef4444"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Incidents per Hour */}
        <Card className="bg-slate-900 border-slate-800 mb-6">
          <CardHeader>
            <CardTitle className="text-white">Incidents Per Hour</CardTitle>
            <CardDescription className="text-slate-400">Incident volume trend throughout the day</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={responseTimeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="time" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #475569',
                    borderRadius: '8px'
                  }}
                  labelStyle={{ color: '#e2e8f0' }}
                />
                <Bar dataKey="incidents" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white text-sm">Top Threat</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-red-400">Brute Force</p>
              <p className="text-sm text-slate-400 mt-2">245 incidents (19.6%)</p>
              <Badge className="mt-4 bg-red-500/20 text-red-400 border-red-500/30">High Priority</Badge>
            </CardContent>
          </Card>

          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white text-sm">Peak Hour</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-blue-400">12:00</p>
              <p className="text-sm text-slate-400 mt-2">25 incidents detected</p>
              <p className="text-xs text-slate-500 mt-2">Avg response: 3.2 min</p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white text-sm">System Health</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-green-400">99.8%</p>
              <p className="text-sm text-slate-400 mt-2">Uptime (30 days)</p>
              <Badge className="mt-4 bg-green-500/20 text-green-400 border-green-500/30">Healthy</Badge>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
