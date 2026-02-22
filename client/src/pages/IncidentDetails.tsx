import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AlertCircle, Clock, CheckCircle, FileText, Download, Share2, ArrowLeft } from 'lucide-react';
import { useLocation } from 'wouter';

interface LogEntry {
  timestamp: string;
  level: 'info' | 'warning' | 'error' | 'critical';
  message: string;
  source: string;
}

interface Action {
  id: string;
  name: string;
  status: 'pending' | 'executing' | 'completed' | 'failed';
  timestamp: string;
  details: string;
}

export default function IncidentDetails() {
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState<'overview' | 'logs' | 'actions' | 'timeline'>('overview');

  // Mock incident data
  const incident = {
    id: 'SEC-2026-1847',
    title: 'Brute Force Attack on Admin Account',
    description: 'Multiple failed login attempts detected from external IP address targeting admin account',
    severity: 'high' as const,
    status: 'resolved' as const,
    created: '2026-02-22T10:30:00Z',
    resolved: '2026-02-22T10:33:45Z',
    responseTime: '3 minutes 45 seconds',
    affectedSystems: ['auth-server-01', 'admin-account'],
    sourceIP: '192.168.1.100',
    targetUser: 'admin@company.com',
    failedAttempts: 247,
    riskScore: 92
  };

  const logs: LogEntry[] = [
    {
      timestamp: '2026-02-22T10:30:00Z',
      level: 'critical',
      message: 'High number of failed authentication attempts detected',
      source: 'security-alerts'
    },
    {
      timestamp: '2026-02-22T10:30:15Z',
      level: 'warning',
      message: 'ES|QL analysis: 247 failed attempts in 2 hours from 192.168.1.100',
      source: 'elasticsearch'
    },
    {
      timestamp: '2026-02-22T10:30:30Z',
      level: 'info',
      message: 'Vector search: Found 3 similar incidents in past 90 days',
      source: 'agent-engine'
    },
    {
      timestamp: '2026-02-22T10:31:00Z',
      level: 'info',
      message: 'Agent decision: High confidence attack detected, executing remediation',
      source: 'agent-engine'
    },
    {
      timestamp: '2026-02-22T10:31:15Z',
      level: 'warning',
      message: 'Executing workflow: Isolate admin account',
      source: 'workflow-engine'
    },
    {
      timestamp: '2026-02-22T10:31:45Z',
      level: 'info',
      message: 'Admin account disabled successfully',
      source: 'workflow-engine'
    },
    {
      timestamp: '2026-02-22T10:32:00Z',
      level: 'info',
      message: 'Blocking IP 192.168.1.100 at firewall',
      source: 'workflow-engine'
    },
    {
      timestamp: '2026-02-22T10:32:30Z',
      level: 'info',
      message: 'Incident case created: SEC-2026-1847',
      source: 'elasticsearch'
    },
    {
      timestamp: '2026-02-22T10:33:00Z',
      level: 'info',
      message: 'Security team notified via email and Slack',
      source: 'notification-service'
    },
    {
      timestamp: '2026-02-22T10:33:45Z',
      level: 'info',
      message: 'Incident resolved and documented',
      source: 'agent-engine'
    }
  ];

  const actions: Action[] = [
    {
      id: '1',
      name: 'Analyze Logs',
      status: 'completed',
      timestamp: '2026-02-22T10:30:15Z',
      details: 'ES|QL query analyzed 10,000+ log entries in 2.3 seconds'
    },
    {
      id: '2',
      name: 'Search Similar Incidents',
      status: 'completed',
      timestamp: '2026-02-22T10:30:30Z',
      details: 'Vector search found 3 similar brute force attacks from past 90 days'
    },
    {
      id: '3',
      name: 'Disable Admin Account',
      status: 'completed',
      timestamp: '2026-02-22T10:31:45Z',
      details: 'Admin account disabled and active sessions terminated'
    },
    {
      id: '4',
      name: 'Block Source IP',
      status: 'completed',
      timestamp: '2026-02-22T10:32:00Z',
      details: 'IP 192.168.1.100 blocked at firewall for 24 hours'
    },
    {
      id: '5',
      name: 'Create Incident Case',
      status: 'completed',
      timestamp: '2026-02-22T10:32:30Z',
      details: 'Case SEC-2026-1847 created in Elasticsearch with full context'
    },
    {
      id: '6',
      name: 'Notify Security Team',
      status: 'completed',
      timestamp: '2026-02-22T10:33:00Z',
      details: 'Email and Slack notifications sent to security team'
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'high':
        return 'bg-orange-500/20 text-orange-400 border-orange-500/30';
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default:
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'text-green-400';
      case 'executing':
        return 'text-blue-400';
      case 'failed':
        return 'text-red-400';
      default:
        return 'text-yellow-400';
    }
  };

  const getLogLevelColor = (level: string) => {
    switch (level) {
      case 'critical':
        return 'bg-red-500/20 text-red-400';
      case 'error':
        return 'bg-orange-500/20 text-orange-400';
      case 'warning':
        return 'bg-yellow-500/20 text-yellow-400';
      default:
        return 'bg-blue-500/20 text-blue-400';
    }
  };

  const handleExportPDF = () => {
    alert('PDF export feature coming soon. Would include: incident summary, logs, actions, and recommendations.');
  };

  const handleExportCSV = () => {
    alert('CSV export feature coming soon. Would export logs and actions data.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-4">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              className="text-slate-400 hover:text-white"
              onClick={() => navigate('/dashboard')}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="border-slate-700 text-slate-300 hover:bg-slate-800"
                onClick={handleExportPDF}
              >
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-slate-700 text-slate-300 hover:bg-slate-800"
                onClick={handleExportCSV}
              >
                <FileText className="w-4 h-4 mr-2" />
                Export CSV
              </Button>
            </div>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">{incident.title}</h1>
            <p className="text-slate-400 text-sm">Case ID: {incident.id}</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        {/* Incident Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="bg-slate-900 border-slate-800">
            <CardContent className="pt-6">
              <p className="text-sm text-slate-400 mb-1">Severity</p>
              <Badge className={getSeverityColor(incident.severity)}>
                {incident.severity.toUpperCase()}
              </Badge>
            </CardContent>
          </Card>
          <Card className="bg-slate-900 border-slate-800">
            <CardContent className="pt-6">
              <p className="text-sm text-slate-400 mb-1">Status</p>
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                {incident.status.toUpperCase()}
              </Badge>
            </CardContent>
          </Card>
          <Card className="bg-slate-900 border-slate-800">
            <CardContent className="pt-6">
              <p className="text-sm text-slate-400 mb-1">Response Time</p>
              <p className="text-lg font-bold text-white">{incident.responseTime}</p>
            </CardContent>
          </Card>
          <Card className="bg-slate-900 border-slate-800">
            <CardContent className="pt-6">
              <p className="text-sm text-slate-400 mb-1">Risk Score</p>
              <p className="text-lg font-bold text-red-400">{incident.riskScore}/100</p>
            </CardContent>
          </Card>
        </div>

        {/* Incident Details */}
        <Card className="bg-slate-900 border-slate-800 mb-8">
          <CardHeader>
            <CardTitle className="text-white">Incident Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-slate-400 mb-1">Description</p>
                <p className="text-white">{incident.description}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">Affected Systems</p>
                <div className="flex flex-wrap gap-2">
                  {incident.affectedSystems.map((system) => (
                    <Badge key={system} className="bg-slate-800 text-slate-300 border-slate-700">
                      {system}
                    </Badge>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">Source IP</p>
                <p className="text-white font-mono">{incident.sourceIP}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">Target User</p>
                <p className="text-white">{incident.targetUser}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">Failed Attempts</p>
                <p className="text-white font-bold">{incident.failedAttempts}</p>
              </div>
              <div>
                <p className="text-sm text-slate-400 mb-1">Created At</p>
                <p className="text-white text-sm">{new Date(incident.created).toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <div className="mb-6 flex gap-2 border-b border-slate-800">
          {(['overview', 'logs', 'actions', 'timeline'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-slate-400 hover:text-slate-300'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Executive Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                <h3 className="font-semibold text-white mb-2">What Happened</h3>
                <p className="text-slate-300">
                  An attacker attempted 247 failed login attempts against the admin account from IP 192.168.1.100 over a 2-hour period. The CyberGuard AI Agent detected this pattern, analyzed historical data to confirm it was a brute force attack, and automatically executed remediation workflows.
                </p>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                <h3 className="font-semibold text-white mb-2">Actions Taken</h3>
                <ul className="text-slate-300 space-y-1">
                  <li>✅ Disabled admin account to prevent unauthorized access</li>
                  <li>✅ Blocked source IP at firewall for 24 hours</li>
                  <li>✅ Terminated all active sessions from the admin account</li>
                  <li>✅ Created incident case for documentation and compliance</li>
                  <li>✅ Notified security team for manual verification</li>
                </ul>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                <h3 className="font-semibold text-white mb-2">Recommendations</h3>
                <ul className="text-slate-300 space-y-1">
                  <li>🔐 Implement multi-factor authentication (MFA) for admin accounts</li>
                  <li>🔐 Review admin account activity logs for past 30 days</li>
                  <li>🔐 Consider IP whitelisting for administrative access</li>
                  <li>🔐 Conduct security awareness training for admin users</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'logs' && (
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Incident Logs</CardTitle>
              <CardDescription className="text-slate-400">Complete audit trail of all events</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {logs.map((log, index) => (
                  <div key={index} className="border border-slate-800 rounded-lg p-3 hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start gap-3">
                      <Badge className={getLogLevelColor(log.level)}>
                        {log.level.toUpperCase()}
                      </Badge>
                      <div className="flex-1">
                        <p className="text-white text-sm">{log.message}</p>
                        <div className="flex items-center gap-4 mt-1 text-xs text-slate-500">
                          <span>{log.source}</span>
                          <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'actions' && (
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Executed Actions</CardTitle>
              <CardDescription className="text-slate-400">All remediation actions taken by the agent</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {actions.map((action) => (
                  <div key={action.id} className="border border-slate-800 rounded-lg p-4 hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-white">{action.name}</h3>
                      <div className="flex items-center gap-2">
                        {action.status === 'completed' && (
                          <CheckCircle className="w-5 h-5 text-green-400" />
                        )}
                        <span className={`text-sm font-medium ${getStatusColor(action.status)}`}>
                          {action.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                    <p className="text-slate-400 text-sm mb-2">{action.details}</p>
                    <p className="text-xs text-slate-500">{new Date(action.timestamp).toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {activeTab === 'timeline' && (
          <Card className="bg-slate-900 border-slate-800">
            <CardHeader>
              <CardTitle className="text-white">Incident Timeline</CardTitle>
              <CardDescription className="text-slate-400">Chronological view of all events</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {logs.map((log, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 rounded-full bg-blue-500 mt-1.5" />
                      {index < logs.length - 1 && <div className="w-0.5 h-12 bg-slate-700 my-2" />}
                    </div>
                    <div className="pb-4">
                      <p className="text-white font-medium">{log.message}</p>
                      <p className="text-xs text-slate-500 mt-1">
                        {new Date(log.timestamp).toLocaleTimeString()} • {log.source}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
}
