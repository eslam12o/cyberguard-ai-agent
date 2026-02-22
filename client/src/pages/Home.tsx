import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Shield, Zap, BarChart3, ArrowRight } from "lucide-react";
import { useLocation } from "wouter";

/**
 * CyberGuard AI Agent - Security Incident Response Dashboard
 * 
 * Design Philosophy: Modern Security Intelligence
 * - Dark professional theme with accent colors (red for alerts, green for safe)
 * - Clean typography with emphasis on data clarity
 * - Minimal but impactful layout
 */
export default function Home() {
  const [, navigate] = useLocation();
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-blue-500" />
            <h1 className="text-2xl font-bold text-white">CyberGuard AI</h1>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-green-500/10 text-green-400 border-green-500/30">Active</Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12">
        {/* Hero Section */}
        <div className="mb-16">
          <div className="max-w-3xl mb-8">
            <h2 className="text-5xl font-bold text-white mb-4 leading-tight">Intelligent Security Incident Response</h2>
            <p className="text-xl text-slate-400 mb-8">Automated threat analysis, context-driven decisions, and instant remediation powered by Elasticsearch Agent Builder.</p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
              onClick={() => navigate('/agent')}
              className="bg-blue-600 hover:bg-blue-700 text-white" 
              size="lg"
            >
              Start Agent Chat
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button 
              onClick={() => navigate('/dashboard')}
              variant="outline" 
              className="border-slate-700 text-slate-300 hover:bg-slate-800" 
              size="lg"
            >
              View Dashboard
            </Button>
            </div>
          </div>
        </div>

        {/* Key Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {/* Feature 1: Log Analysis */}
          <Card className="bg-slate-900 border-slate-800 hover:border-slate-700 transition-colors">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <BarChart3 className="w-5 h-5 text-blue-400" />
                <CardTitle className="text-white">ES|QL Analysis</CardTitle>
              </div>
              <CardDescription className="text-slate-400">Real-time log analysis</CardDescription>
            </CardHeader>
            <CardContent className="text-slate-300">
              Analyze security logs using ES|QL queries to detect attack patterns, failed login attempts, and suspicious activities in real-time.
            </CardContent>
          </Card>

          {/* Feature 2: Context Search */}
          <Card className="bg-slate-900 border-slate-800 hover:border-slate-700 transition-colors">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <AlertCircle className="w-5 h-5 text-amber-400" />
                <CardTitle className="text-white">Vector Search</CardTitle>
              </div>
              <CardDescription className="text-slate-400">Historical context</CardDescription>
            </CardHeader>
            <CardContent className="text-slate-300">
              Search for similar past incidents using vector embeddings to understand attack patterns and apply proven remediation strategies.
            </CardContent>
          </Card>

          {/* Feature 3: Automated Response */}
          <Card className="bg-slate-900 border-slate-800 hover:border-slate-700 transition-colors">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <Zap className="w-5 h-5 text-green-400" />
                <CardTitle className="text-white">Workflows</CardTitle>
              </div>
              <CardDescription className="text-slate-400">Instant remediation</CardDescription>
            </CardHeader>
            <CardContent className="text-slate-300">
              Execute automated workflows to isolate compromised hosts, create incident cases, and notify security teams instantly.
            </CardContent>
          </Card>
        </div>

        {/* How It Works */}
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-8 mb-16">
          <h3 className="text-2xl font-bold text-white mb-8">How CyberGuard Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: 1, title: "Receive Alert", desc: "Security alert triggers the Agent" },
              { step: 2, title: "Analyze", desc: "ES|QL queries examine logs" },
              { step: 3, title: "Contextualize", desc: "Vector search finds similar incidents" },
              { step: 4, title: "Respond", desc: "Workflows execute remediation" },
            ].map((item) => (
              <div key={item.step} className="relative">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg mb-4">
                    {item.step}
                  </div>
                  <h4 className="font-semibold text-white text-center mb-2">{item.title}</h4>
                  <p className="text-sm text-slate-400 text-center">{item.desc}</p>
                </div>
                {item.step < 4 && (
                  <div className="hidden md:block absolute top-6 -right-3 w-6 h-0.5 bg-gradient-to-r from-blue-600 to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Technology Stack */}
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-white mb-6">Technology Stack</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Elasticsearch", desc: "Search & Analytics" },
              { name: "Agent Builder", desc: "AI Orchestration" },
              { name: "ES|QL", desc: "Log Analysis" },
              { name: "Workflows", desc: "Automation" },
              { name: "Vector Search", desc: "Context" },
              { name: "React 19", desc: "Frontend" },
              { name: "Tailwind CSS", desc: "Styling" },
              { name: "shadcn/ui", desc: "Components" },
            ].map((tech) => (
              <div key={tech.name} className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
                <p className="font-semibold text-white text-sm">{tech.name}</p>
                <p className="text-xs text-slate-400">{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/50 mt-16">
        <div className="container py-8 text-center text-slate-400 text-sm">
          <p>CyberGuard AI Agent • Elasticsearch Agent Builder Hackathon 2026</p>
          <p className="mt-2">Deadline: February 27, 2026 • Prize Pool: $20,000</p>
        </div>
      </footer>
    </div>
  );
}
