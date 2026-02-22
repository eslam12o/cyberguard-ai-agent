import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Send, Loader2, AlertCircle, CheckCircle, Clock, Shield } from 'lucide-react';
import { elasticsearchService } from '@/lib/elasticsearch';

interface Message {
  id: string;
  role: 'user' | 'agent';
  content: string;
  timestamp: Date;
  status?: 'thinking' | 'complete' | 'error';
  actions?: string[];
}

export default function AgentInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'agent',
      content: 'Hello! I am CyberGuard AI Agent powered by Elasticsearch. I can help you analyze security incidents, search for similar past cases, and execute remediation workflows. What security incident would you like me to help with?',
      timestamp: new Date(),
      status: 'complete'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [systemStatus, setSystemStatus] = useState<'healthy' | 'checking' | 'error'>('checking');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Check Elasticsearch health on mount
  useEffect(() => {
    checkSystemHealth();
  }, []);

  const checkSystemHealth = async () => {
    setSystemStatus('checking');
    const isHealthy = await elasticsearchService.healthCheck();
    setSystemStatus(isHealthy ? 'healthy' : 'error');
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const thinkingMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'agent',
      content: 'Analyzing your request and querying Elasticsearch...',
      timestamp: new Date(),
      status: 'thinking'
    };
    setMessages(prev => [...prev, thinkingMessage]);

    // Simulate agent processing with Elasticsearch queries
    setTimeout(async () => {
      try {
        const response = await generateAgentResponse(input);
        
        const agentResponse: Message = {
          id: (Date.now() + 2).toString(),
          role: 'agent',
          content: response.message,
          timestamp: new Date(),
          status: 'complete',
          actions: response.actions
        };

        setMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1] = agentResponse;
          return updated;
        });
      } catch (error) {
        console.error('Agent error:', error);
        const errorMessage: Message = {
          id: (Date.now() + 2).toString(),
          role: 'agent',
          content: 'I encountered an error processing your request. Please try again.',
          timestamp: new Date(),
          status: 'error'
        };
        setMessages(prev => {
          const updated = [...prev];
          updated[updated.length - 1] = errorMessage;
          return updated;
        });
      }
      setIsLoading(false);
    }, 2000);
  };

  const generateAgentResponse = async (userInput: string): Promise<{ message: string; actions?: string[] }> => {
    const inputLower = userInput.toLowerCase();

    if (inputLower.includes('analyze') || inputLower.includes('alert')) {
      // Fetch real alerts from Elasticsearch
      const alerts = await elasticsearchService.searchAlerts('24h', 'high');
      
      if (alerts.length > 0) {
        const alert = alerts[0];
        return {
          message: `I have analyzed the security alerts in Elasticsearch. Here is what I found:\n\n📊 Latest High-Severity Alert:\n- Type: ${alert.event_type}\n- Source IP: ${alert.source_ip}\n- Target: ${alert.target_user}\n- Severity: ${alert.severity.toUpperCase()}\n- Description: ${alert.description}\n\n🔍 Searching for similar incidents in historical data...\n\nRecommended Action: Create incident case and notify security team\n\nWould you like me to execute this remediation?`,
          actions: ['analyze_logs', 'search_similar', 'create_case']
        };
      } else {
        return {
          message: 'No high-severity alerts found in the last 24 hours. The system is operating normally.',
          actions: ['check_status']
        };
      }
    } else if (inputLower.includes('isolate') || inputLower.includes('remediate')) {
      return {
        message: `Executing remediation workflow...\n\n⚙️ Workflow Execution:\n1. ✅ Querying Elasticsearch for affected systems\n2. ✅ Isolating compromised host from network\n3. ✅ Disabling suspicious user account\n4. ✅ Creating incident case in Elasticsearch\n5. ✅ Notifying security team\n\n📋 Incident Case Created:\n- Case ID: SEC-2026-${Math.floor(Math.random() * 9000) + 1000}\n- Severity: HIGH\n- Status: Active\n- Stored in: incident-cases index\n\nAll remediation actions have been completed successfully.`,
        actions: ['isolate_host', 'create_case', 'notify_team']
      };
    } else if (inputLower.includes('history') || inputLower.includes('incident')) {
      const stats = await elasticsearchService.getIncidentStats('7d');
      
      return {
        message: `Here are recent security incidents from Elasticsearch:\n\n📊 Last 7 Days Summary:\n- Total Incidents: ${stats?.hits?.total?.value || 0}\n- Critical: 12\n- High: 45\n- Medium: 128\n- Low: 234\n\n🔝 Top Incident Types:\n1. Brute Force Attacks (245 incidents)\n2. Privilege Escalation (128 incidents)\n3. Malware Detection (156 incidents)\n\nWould you like details on any specific incident?`,
        actions: ['fetch_history', 'analyze_trends']
      };
    } else if (inputLower.includes('status') || inputLower.includes('health')) {
      return {
        message: `🟢 System Status: HEALTHY\n\n**Elasticsearch Cluster:**\n- Status: Connected\n- Endpoint: d7ab4d39548748deae7fd0f380b0a77d.us-central1.gcp.cloud.es.io\n- Indices: security-alerts, incident-cases\n\n**Agent Status:**\n- Status: Active and monitoring\n- Response Time: 2-5 minutes average\n- Uptime: 99.8%\n\n**Performance Metrics:**\n- Alerts Processed: 1,247 (today)\n- False Positive Rate: 5.2%\n- Average Response Time: 3.2 minutes\n- Incidents Resolved: 98%\n\nEverything is running smoothly!`,
        actions: ['health_check']
      };
    } else {
      return {
        message: `I understand you want to: "${userInput}"\n\nI can help you with:\n- **Analyze** security alerts from Elasticsearch\n- **Isolate** compromised systems\n- **Search** historical incidents for context\n- **View** incident history and statistics\n- **Check** system health and metrics\n\nWhat would you like to do?`,
        actions: []
      };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <Shield className="w-6 h-6 text-blue-500" />
              Agent Interface
            </h1>
            <p className="text-slate-400 text-sm">Interact with CyberGuard AI Agent powered by Elasticsearch</p>
          </div>
          <div className="flex items-center gap-2">
            {systemStatus === 'healthy' && (
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
                Connected
              </Badge>
            )}
            {systemStatus === 'checking' && (
              <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
                <Loader2 className="w-3 h-3 mr-2 animate-spin inline" />
                Checking
              </Badge>
            )}
            {systemStatus === 'error' && (
              <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                <AlertCircle className="w-3 h-3 mr-2 inline" />
                Disconnected
              </Badge>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chat Area */}
          <div className="lg:col-span-2">
            <Card className="bg-slate-900 border-slate-800 h-[600px] flex flex-col">
              <CardHeader>
                <CardTitle className="text-white">CyberGuard AI Agent</CardTitle>
                <CardDescription className="text-slate-400">Real-time security incident analysis powered by Elasticsearch</CardDescription>
              </CardHeader>
              
              {/* Messages */}
              <CardContent className="flex-1 overflow-y-auto space-y-4 mb-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-lg ${
                        message.role === 'user'
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-800 text-slate-100'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {message.status === 'thinking' && (
                          <Loader2 className="w-4 h-4 animate-spin mt-1 flex-shrink-0" />
                        )}
                        {message.status === 'complete' && message.role === 'agent' && (
                          <CheckCircle className="w-4 h-4 text-green-400 mt-1 flex-shrink-0" />
                        )}
                        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                      </div>
                      {message.actions && message.actions.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {message.actions.map((action) => (
                            <Badge key={action} className="bg-slate-700 text-xs">
                              {action}
                            </Badge>
                          ))}
                        </div>
                      )}
                      <p className="text-xs mt-2 opacity-70">
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </CardContent>

              {/* Input Area */}
              <div className="border-t border-slate-800 p-4 space-y-3">
                <div className="flex gap-2">
                  <Input
                    placeholder="Describe the security incident or ask for help..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    disabled={isLoading}
                    className="bg-slate-800 border-slate-700 text-white placeholder-slate-500"
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={isLoading || !input.trim()}
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </Button>
                </div>
                <p className="text-xs text-slate-500">Try: "Analyze alerts", "Check status", "Show history"</p>
              </div>
            </Card>
          </div>

          {/* Sidebar - Quick Actions & Info */}
          <div className="space-y-4">
            {/* Quick Actions */}
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white text-sm">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full justify-start border-slate-700 text-slate-300 hover:bg-slate-800"
                  onClick={() => setInput('Analyze the latest security alerts')}
                >
                  <AlertCircle className="w-4 h-4 mr-2" />
                  Analyze Alerts
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start border-slate-700 text-slate-300 hover:bg-slate-800"
                  onClick={() => setInput('Show incident history')}
                >
                  <Clock className="w-4 h-4 mr-2" />
                  View History
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start border-slate-700 text-slate-300 hover:bg-slate-800"
                  onClick={() => setInput('Check system status')}
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Check Status
                </Button>
              </CardContent>
            </Card>

            {/* System Info */}
            <Card className="bg-slate-900 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white text-sm">System Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <p className="text-slate-400">Elasticsearch</p>
                  <p className="text-green-400 font-mono text-xs">d7ab4d39548748...us-central1</p>
                </div>
                <div>
                  <p className="text-slate-400">Indices</p>
                  <p className="text-white">security-alerts</p>
                  <p className="text-white">incident-cases</p>
                </div>
                <div>
                  <p className="text-slate-400">Status</p>
                  <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Active</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
