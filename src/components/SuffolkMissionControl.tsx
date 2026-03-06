"use client";

import React, { useState, useEffect, useCallback } from 'react';
import {
  Building2, Users, Zap, AlertTriangle, TrendingUp, TrendingDown, MapPin, Clock, CheckCircle,
  Home, Settings, Code, Target, Activity, Shield, Wrench, FileText, Eye, MoreVertical, ChevronRight,
  Network, Cpu, AlertCircle, BarChart3, Database, GitBranch, Brain,
  Layers, Grid3x3, Play, Lock, HardHat, Hammer, Layout, Radio
} from 'lucide-react';

interface WorkshopModule {
  id: number;
  name: string;
  tools: string[];
  widgets: number;
  lastUpdated: string;
  status: string;
  actions: number;
}

interface ConstructionPhase {
  id: number;
  name: string;
  status: string;
  percentComplete: number;
  color: string;
}

interface Project {
  id: string;
  name: string;
  location: string;
  value: string;
  phase: string;
  progress: number;
}

interface Alert {
  id: number;
  severity: string;
  source: string;
  message: string;
  timestamp: string;
  systemAffected: string[];
}

interface GovernedAction {
  id: number;
  name: string;
  trigger: string;
  module: string;
  status: string;
  executions: number;
  permissions: string[];
}

export default function SuffolkMissionControl() {
  const [activeTab, setActiveTab] = useState('landing');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [counters, setCounters] = useState({ projects: 0, portfolio: 0, workers: 0, technologies: 0 });
  const [sensorData, setSensorData] = useState<Record<string, unknown>>({});
  const [controlTowerTab, setControlTowerTab] = useState('see');
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [executingAction, setExecutingAction] = useState<number | null>(null);
  const [actionLog, setActionLog] = useState<Array<{ timestamp: string; action: string; status: string; details: string }>>([]);

  // Animated counters effect
  useEffect(() => {
    const targets = { projects: 3, portfolio: 520, workers: 950, technologies: 47 };
    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      setCounters({
        projects: Math.floor(targets.projects * progress),
        portfolio: Math.floor(targets.portfolio * progress),
        workers: Math.floor(targets.workers * progress),
        technologies: Math.floor(targets.technologies * progress),
      });

      if (progress < 1) requestAnimationFrame(animate);
    };

    animate();
  }, []);

  // Simulate live sensor data
  useEffect(() => {
    const interval = setInterval(() => {
      setSensorData({
        temperatureTrend: Array.from({ length: 24 }, (_, i) => ({
          hour: `${i}:00`,
          celsius: 18 + Math.sin(i / 4) * 5 + Math.random() * 3
        })),
        safetyMetrics: { incidents: 2, near_misses: 8, safety_score: 94 },
        scheduleVariance: Math.random() * 10 - 5,
        budgetVariance: Math.random() * 8 - 4
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Construction Lifecycle Data
  const constructionPhases: ConstructionPhase[] = [
    { id: 1, name: 'Preconstruction', status: 'complete', percentComplete: 100, color: '#94a3b8' },
    { id: 2, name: 'Design', status: 'complete', percentComplete: 100, color: '#94a3b8' },
    { id: 3, name: 'Procurement', status: 'complete', percentComplete: 100, color: '#94a3b8' },
    { id: 4, name: 'Mobilization', status: 'complete', percentComplete: 100, color: '#94a3b8' },
    { id: 5, name: 'Foundation', status: 'complete', percentComplete: 100, color: '#94a3b8' },
    { id: 6, name: 'Structure', status: 'in_progress', percentComplete: 65, color: '#f59e0b' },
    { id: 7, name: 'Envelope', status: 'not_started', percentComplete: 0, color: '#e5e7eb' },
    { id: 8, name: 'MEP', status: 'not_started', percentComplete: 0, color: '#e5e7eb' },
    { id: 9, name: 'Finishes', status: 'not_started', percentComplete: 0, color: '#e5e7eb' },
    { id: 10, name: 'Commissioning', status: 'not_started', percentComplete: 0, color: '#e5e7eb' },
    { id: 11, name: 'Punch List', status: 'not_started', percentComplete: 0, color: '#e5e7eb' },
    { id: 12, name: 'Turnover', status: 'not_started', percentComplete: 0, color: '#e5e7eb' }
  ];

  const projects: Project[] = [
    { id: 'meridian', name: 'Meridian Tower', location: 'Downtown', value: '$245M', phase: 'Structure', progress: 65 },
    { id: 'desert', name: 'Desert Springs', location: 'West Valley', value: '$180M', phase: 'Foundation', progress: 42 },
    { id: 'pacific', name: 'Pacific Gateway', location: 'Harbor District', value: '$320M', phase: 'Envelope', progress: 28 }
  ];

  const workshopModules: WorkshopModule[] = [
    { id: 1, name: 'Project Command Center', tools: ['Procore', 'Slack', 'Tableau'], widgets: 12, lastUpdated: '2 min ago', status: 'active', actions: 5 },
    { id: 2, name: 'Schedule Control Tower', tools: ['ALICE', 'CPM', 'AI Optimizer'], widgets: 8, lastUpdated: '1 min ago', status: 'active', actions: 3 },
    { id: 3, name: 'Cost Control Tower', tools: ['Procore', 'EVM', 'Analytics'], widgets: 10, lastUpdated: '5 min ago', status: 'active', actions: 2 },
    { id: 4, name: 'Safety Control Tower', tools: ['Newmetrix', 'Sensors', 'AlertAI'], widgets: 7, lastUpdated: '1 min ago', status: 'active', actions: 1 },
    { id: 5, name: 'Quality Control Tower', tools: ['BIM 360', 'Inspections', 'ML'], widgets: 9, lastUpdated: '3 min ago', status: 'active', actions: 4 },
    { id: 6, name: 'Procurement Tracker', tools: ['SAP', 'RFQ Tools', 'Vendor Portal'], widgets: 6, lastUpdated: '12 min ago', status: 'active', actions: 2 },
    { id: 7, name: 'Field Operations', tools: ['Mobile App', 'GPS', 'IoT'], widgets: 11, lastUpdated: '30 sec ago', status: 'active', actions: 8 },
    { id: 8, name: 'Executive Briefing Room', tools: ['Dashboard', 'Analytics', 'Reports'], widgets: 5, lastUpdated: '15 min ago', status: 'active', actions: 0 },
    { id: 9, name: 'Digital Twin Viewer', tools: ['Revit', 'BIM', '3D Render'], widgets: 4, lastUpdated: '7 min ago', status: 'active', actions: 1 },
    { id: 10, name: 'Lifecycle Progress Tracker', tools: ['Phase Gates', 'Workflows', 'Timeline'], widgets: 8, lastUpdated: '2 min ago', status: 'active', actions: 2 }
  ];

  const realTimeAlerts: Alert[] = [
    { id: 1, severity: 'critical', source: 'Newmetrix', message: 'High heat stress detected at Crane Station 2', timestamp: '2 sec ago', systemAffected: ['Safety'] },
    { id: 2, severity: 'warning', source: 'ALICE', message: 'Schedule variance: Critical path delay 4.5 days', timestamp: '1 min ago', systemAffected: ['Schedule'] },
    { id: 3, severity: 'critical', source: 'Procore', message: 'Budget overrun on concrete pour: $47K over estimate', timestamp: '3 min ago', systemAffected: ['Cost', 'Finance'] },
    { id: 4, severity: 'info', source: 'BIM 360', message: 'Structural column deviation detected: 2cm variance', timestamp: '5 min ago', systemAffected: ['Quality'] },
    { id: 5, severity: 'warning', source: 'Field Mobile', message: 'Inventory: Steel reinforcement at 68% of required', timestamp: '8 min ago', systemAffected: ['Procurement', 'Schedule'] }
  ];

  const governedActions: GovernedAction[] = [
    { id: 1, name: 'Escalate Safety Alert', trigger: 'High-Risk Event', module: 'Safety Control Tower', status: 'pending', executions: 12, permissions: ['Safety Manager', 'PM'] },
    { id: 2, name: 'Update Critical Path', trigger: 'Delay >3 days', module: 'Schedule Control Tower', status: 'executing', executions: 8, permissions: ['Scheduler', 'PM'] },
    { id: 3, name: 'Approve Cost Change', trigger: 'Variance >$50K', module: 'Cost Control Tower', status: 'executed', executions: 24, permissions: ['CFO', 'PM'] },
    { id: 4, name: 'Issue Quality Alert', trigger: 'Defect Found', module: 'Quality Control Tower', status: 'pending', executions: 15, permissions: ['QA Manager', 'PM'] },
    { id: 5, name: 'Authorize Procurement', trigger: 'Lead Time Risk', module: 'Procurement Tracker', status: 'executed', executions: 31, permissions: ['Procurement Manager', 'PM'] },
    { id: 6, name: 'Adjust Resource Plan', trigger: 'Constraint Detected', module: 'Field Operations', status: 'pending', executions: 19, permissions: ['Operations Manager', 'PM'] }
  ];

  const lastMileGapMetrics = {
    meanTimeToAction: '2.3 min',
    actionsPerDay: 47,
    gapClosurePercent: 87,
    alertsResponded: 142,
    pendingActions: 8
  };

  // Execute governed action
  const handleExecuteAction = useCallback((action: GovernedAction) => {
    setExecutingAction(action.id);

    const newLogEntry = {
      timestamp: new Date().toLocaleTimeString(),
      action: action.name,
      status: 'executed',
      details: `Action validated and executed: ${action.name}`
    };

    setActionLog(prev => [newLogEntry, ...prev.slice(0, 4)]);

    setTimeout(() => setExecutingAction(null), 1500);
  }, []);

  // Workshop Module Card Component
  const WorkshopModuleCard = ({ module }: { module: WorkshopModule }) => (
    <div className="bg-slate-800 border border-slate-700 rounded-lg p-4 hover:border-amber-600 transition-colors">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-serif text-sm font-semibold text-amber-50 mb-1">{module.name}</h3>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Radio className="w-3 h-3" style={{ color: module.status === 'active' ? '#10b981' : '#6b7280' }} />
            <span>{module.status === 'active' ? 'Active' : 'Inactive'}</span>
          </div>
        </div>
        <span className="px-2 py-1 bg-amber-900/30 text-amber-200 rounded text-xs font-mono">
          {module.actions} action{module.actions !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400">Tools</span>
          <span className="text-amber-100">{module.tools.length}</span>
        </div>
        <div className="flex flex-wrap gap-1">
          {module.tools.map((tool, i) => (
            <span key={i} className="px-2 py-1 bg-slate-700 text-slate-300 rounded text-xs">
              {tool}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-2 border-t border-slate-700 flex items-center justify-between text-xs text-slate-400">
        <span>{module.widgets} widgets</span>
        <span>{module.lastUpdated}</span>
      </div>
    </div>
  );

  // Lifecycle Phase Card
  const LifecyclePhaseCard = ({ phase, isCurrent }: { phase: ConstructionPhase; isCurrent: boolean }) => (
    <div className={`flex flex-col items-center gap-2 p-3 rounded-lg border transition-all ${
      phase.status === 'complete' ? 'bg-slate-700/50 border-slate-600' :
      phase.status === 'in_progress' ? 'bg-amber-900/30 border-amber-600' :
      'bg-slate-800/50 border-slate-700'
    } ${isCurrent ? 'ring-2 ring-amber-500' : ''}`}>
      <div className="text-xs font-mono text-slate-400">{phase.id}</div>
      <div className="w-12 h-12 rounded flex items-center justify-center" style={{ backgroundColor: phase.color + '40', borderWidth: 2, borderColor: phase.color }}>
        {phase.status === 'complete' && <CheckCircle className="w-6 h-6 text-slate-400" />}
        {phase.status === 'in_progress' && <Zap className="w-6 h-6 text-amber-500" />}
        {phase.status === 'not_started' && <div className="w-4 h-4 rounded-full border-2 border-slate-600" />}
      </div>
      <h4 className="text-xs font-semibold text-amber-50 text-center leading-tight">{phase.name}</h4>
      <div className="w-full bg-slate-700 rounded-full h-1.5 overflow-hidden">
        <div className="h-full" style={{ width: `${phase.percentComplete}%`, backgroundColor: phase.color }}></div>
      </div>
      <span className="text-xs text-slate-400">{phase.percentComplete}%</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation Tabs */}
      <div className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto">
            {['landing', 'command', 'control-tower', 'lifecycle', 'workshop', 'governed-actions', 'technology'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab
                    ? 'border-amber-500 text-amber-50'
                    : 'border-transparent text-slate-400 hover:text-slate-300'
                }`}
              >
                {tab === 'landing' && 'Landing'}
                {tab === 'command' && 'Command'}
                {tab === 'control-tower' && 'Control Tower'}
                {tab === 'lifecycle' && 'Lifecycle'}
                {tab === 'workshop' && 'Workshop'}
                {tab === 'governed-actions' && 'Actions'}
                {tab === 'technology' && 'Technology'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* LANDING TAB */}
        {activeTab === 'landing' && (
          <div className="space-y-8 p-4">
            {/* Hero Section with Last Mile Gap */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-8">
              <h1 className="font-serif text-5xl font-bold text-amber-50 mb-2">Suffolk Mission Control</h1>
              <p className="text-slate-400 mb-6">Real-time construction intelligence platform</p>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                  <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">Projects</div>
                  <div className="text-4xl font-serif font-bold text-amber-50">{counters.projects}</div>
                  <div className="text-xs text-slate-500 mt-2">Active</div>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                  <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">Portfolio Value</div>
                  <div className="text-4xl font-serif font-bold text-amber-50">${counters.portfolio}M</div>
                  <div className="text-xs text-slate-500 mt-2">Combined</div>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                  <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">Workforce</div>
                  <div className="text-4xl font-serif font-bold text-amber-50">{counters.workers}</div>
                  <div className="text-xs text-slate-500 mt-2">Total</div>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                  <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">Technologies</div>
                  <div className="text-4xl font-serif font-bold text-amber-50">{counters.technologies}</div>
                  <div className="text-xs text-slate-500 mt-2">Integrated</div>
                </div>
                <div className="bg-amber-900/30 rounded-lg p-4 border border-amber-700">
                  <div className="text-xs text-amber-200 uppercase tracking-wider mb-2">Last Mile Gap</div>
                  <div className="text-4xl font-serif font-bold text-amber-50">{lastMileGapMetrics.gapClosurePercent}%</div>
                  <div className="text-xs text-amber-300 mt-2">Closure</div>
                </div>
              </div>
            </div>

            {/* Key Metrics Row */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-slate-400 uppercase">Mean Time to Action</span>
                  <Clock className="w-4 h-4 text-amber-500" />
                </div>
                <div className="text-3xl font-serif font-bold text-amber-50">{lastMileGapMetrics.meanTimeToAction}</div>
              </div>
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-slate-400 uppercase">Actions/Day</span>
                  <Zap className="w-4 h-4 text-amber-500" />
                </div>
                <div className="text-3xl font-serif font-bold text-amber-50">{lastMileGapMetrics.actionsPerDay}</div>
              </div>
              <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-slate-400 uppercase">Alerts Responded</span>
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                </div>
                <div className="text-3xl font-serif font-bold text-emerald-400">{lastMileGapMetrics.alertsResponded}</div>
              </div>
            </div>

            {/* Projects Overview */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
              <h2 className="font-serif text-2xl font-bold text-amber-50 mb-4">Active Projects</h2>
              <div className="grid grid-cols-3 gap-4">
                {projects.map(project => (
                  <div key={project.id} className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 hover:border-amber-600 cursor-pointer transition-colors" onClick={() => setSelectedProject(project.id)}>
                    <h3 className="font-serif font-semibold text-amber-50 mb-2">{project.name}</h3>
                    <p className="text-xs text-slate-400 mb-3">{project.location}</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-400">Phase</span>
                        <span className="text-amber-200 font-mono">{project.phase}</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-400">Value</span>
                        <span className="text-amber-200 font-mono">{project.value}</span>
                      </div>
                      <div className="pt-2">
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-400">Progress</span>
                          <span className="text-amber-200">{project.progress}%</span>
                        </div>
                        <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                          <div className="h-full bg-amber-500" style={{ width: `${project.progress}%` }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CONTROL TOWER TAB */}
        {activeTab === 'control-tower' && (
          <div className="space-y-6 p-4">
            <div className="flex gap-2 mb-6">
              {['see', 'decide', 'act'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setControlTowerTab(tab)}
                  className={`px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${
                    controlTowerTab === tab
                      ? 'bg-amber-600 text-amber-50'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {tab === 'see' && 'See'}
                  {tab === 'decide' && 'Decide'}
                  {tab === 'act' && 'Act'}
                </button>
              ))}
            </div>

            {controlTowerTab === 'see' && (
              <div className="space-y-4">
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                  <h2 className="font-serif text-2xl font-bold text-amber-50 mb-4 flex items-center gap-2">
                    <Eye className="w-5 h-5" /> Real-Time Alert Feed
                  </h2>
                  <div className="space-y-3">
                    {realTimeAlerts.map(alert => (
                      <div
                        key={alert.id}
                        onClick={() => setSelectedAlert(selectedAlert?.id === alert.id ? null : alert)}
                        className={`p-4 rounded-lg border cursor-pointer transition-all ${
                          alert.severity === 'critical' ? 'bg-red-900/20 border-red-700/50' :
                          alert.severity === 'warning' ? 'bg-amber-900/20 border-amber-700/50' :
                          'bg-blue-900/20 border-blue-700/50'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${
                              alert.severity === 'critical' ? 'bg-red-500' :
                              alert.severity === 'warning' ? 'bg-amber-500' :
                              'bg-blue-500'
                            }`}></div>
                            <div>
                              <p className="text-sm font-semibold text-amber-50">{alert.message}</p>
                              <p className="text-xs text-slate-400 mt-1">Source: {alert.source}</p>
                            </div>
                          </div>
                          <span className="text-xs text-slate-400">{alert.timestamp}</span>
                        </div>
                        {selectedAlert?.id === alert.id && (
                          <div className="mt-3 pt-3 border-t border-slate-700 space-y-2">
                            <div className="flex flex-wrap gap-2">
                              {alert.systemAffected.map((sys, i) => (
                                <span key={i} className="px-2 py-1 bg-slate-700 text-slate-200 text-xs rounded">
                                  {sys}
                                </span>
                              ))}
                            </div>
                            <p className="text-xs text-slate-400 italic">Context: Related objects and historical patterns loading...</p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {controlTowerTab === 'decide' && (
              <div className="space-y-4">
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                  <h2 className="font-serif text-2xl font-bold text-amber-50 mb-4 flex items-center gap-2">
                    <Brain className="w-5 h-5" /> Decision Context
                  </h2>
                  {selectedAlert ? (
                    <div className="space-y-4">
                      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                        <h3 className="font-semibold text-amber-100 mb-3">Alert Context: {selectedAlert.message}</h3>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-slate-400 text-xs uppercase mb-1">Affected Objects</p>
                            <ul className="space-y-1">
                              <li className="text-amber-50 font-mono text-xs">Crane Station 2 (Equipment)</li>
                              <li className="text-amber-50 font-mono text-xs">Shift 3 Team (Personnel)</li>
                              <li className="text-amber-50 font-mono text-xs">Zone A (Location)</li>
                            </ul>
                          </div>
                          <div>
                            <p className="text-slate-400 text-xs uppercase mb-1">Historical Pattern</p>
                            <ul className="space-y-1">
                              <li className="text-amber-50 font-mono text-xs">3 similar alerts past 7 days</li>
                              <li className="text-amber-50 font-mono text-xs">Avg resolution: 14 min</li>
                              <li className="text-amber-50 font-mono text-xs">Success rate: 94%</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                        <p className="text-slate-400 text-xs uppercase mb-2">Recommended Actions</p>
                        <ul className="space-y-2">
                          <li className="text-amber-50 text-sm flex items-start gap-2">
                            <span className="text-amber-500 mt-0.5">&#8594;</span>
                            Notify safety team with one-click escalation
                          </li>
                          <li className="text-amber-50 text-sm flex items-start gap-2">
                            <span className="text-amber-500 mt-0.5">&#8594;</span>
                            Pause equipment operations in affected zone
                          </li>
                          <li className="text-amber-50 text-sm flex items-start gap-2">
                            <span className="text-amber-500 mt-0.5">&#8594;</span>
                            Trigger incident documentation workflow
                          </li>
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <p className="text-slate-400">Select an alert to see decision context</p>
                  )}
                </div>
              </div>
            )}

            {controlTowerTab === 'act' && (
              <div className="space-y-4">
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                  <h2 className="font-serif text-2xl font-bold text-amber-50 mb-4 flex items-center gap-2">
                    <Zap className="w-5 h-5" /> Governed Actions
                  </h2>
                  {selectedAlert ? (
                    <div className="space-y-3">
                      {governedActions.slice(0, 3).map(action => (
                        <div key={action.id} className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <h3 className="font-semibold text-amber-50 mb-1">{action.name}</h3>
                              <div className="flex gap-2 flex-wrap">
                                <span className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded">Module: {action.module}</span>
                                <span className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded">Perms: {action.permissions.length}</span>
                              </div>
                            </div>
                            <button
                              onClick={() => handleExecuteAction(action)}
                              disabled={executingAction === action.id}
                              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 disabled:bg-slate-600 text-amber-50 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2"
                            >
                              {executingAction === action.id ? 'Executing...' : 'Execute'}
                              <Play className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="text-xs text-slate-400 space-y-1">
                            <p><strong>Validation:</strong> User has required permissions</p>
                            <p><strong>Side Effects:</strong> Updates alert status, notifies team, logs action</p>
                            <p><strong>Audit Trail:</strong> All actions tracked and reversible within 5 min</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-slate-400">Select an alert to see executable actions</p>
                  )}

                  {actionLog.length > 0 && (
                    <div className="mt-6 pt-6 border-t border-slate-700">
                      <h3 className="text-sm font-semibold text-amber-50 mb-3">Recent Executions</h3>
                      <div className="space-y-2">
                        {actionLog.map((entry, i) => (
                          <div key={i} className="text-xs text-slate-400 font-mono flex justify-between">
                            <span>{entry.timestamp} - {entry.action}</span>
                            <span className="text-emerald-400">{entry.status}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* LIFECYCLE TAB */}
        {activeTab === 'lifecycle' && (
          <div className="space-y-6 p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
              <h2 className="font-serif text-2xl font-bold text-amber-50 mb-6">Construction Lifecycle Progress</h2>

              {/* Lifecycle Timeline */}
              <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-6 mb-6">
                <h3 className="text-sm font-semibold text-amber-50 mb-4 uppercase tracking-wider">Portfolio Lifecycle Timeline</h3>
                <div className="grid grid-cols-6 gap-2 mb-6">
                  {constructionPhases.slice(0, 6).map((phase) => (
                    <LifecyclePhaseCard key={phase.id} phase={phase} isCurrent={phase.status === 'in_progress'} />
                  ))}
                </div>
                <div className="grid grid-cols-6 gap-2">
                  {constructionPhases.slice(6).map((phase) => (
                    <LifecyclePhaseCard key={phase.id} phase={phase} isCurrent={false} />
                  ))}
                </div>
              </div>

              {/* Phase Metrics */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-amber-900/20 border border-amber-700/50 rounded-lg p-4">
                  <p className="text-xs text-amber-200 uppercase mb-2">Current Phase</p>
                  <p className="text-2xl font-serif font-bold text-amber-50">Structure</p>
                  <p className="text-xs text-amber-300 mt-2">65% complete across portfolio</p>
                </div>
                <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                  <p className="text-xs text-slate-400 uppercase mb-2">Phases Complete</p>
                  <p className="text-2xl font-serif font-bold text-amber-50">5 of 12</p>
                  <p className="text-xs text-slate-400 mt-2">Preconstruction through Foundation</p>
                </div>
                <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                  <p className="text-xs text-slate-400 uppercase mb-2">Gate Status</p>
                  <p className="text-2xl font-serif font-bold text-emerald-400">All Passed</p>
                  <p className="text-xs text-slate-400 mt-2">Next: Envelope gate review</p>
                </div>
              </div>

              {/* Per-Project Lifecycle */}
              <h3 className="text-sm font-semibold text-amber-50 mt-6 mb-4 uppercase tracking-wider">Project-Specific Phases</h3>
              <div className="space-y-4">
                {projects.map(project => {
                  return (
                    <div key={project.id} className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-semibold text-amber-50">{project.name}</h4>
                        <span className="text-xs text-slate-400">{project.phase}</span>
                      </div>
                      <div className="flex gap-2 overflow-x-auto pb-2">
                        {constructionPhases.map((phase) => {
                          let phaseStatus = 'not_started';
                          const currentPhaseIdx = constructionPhases.findIndex(p => p.name === project.phase);
                          if (currentPhaseIdx >= 0) {
                            if (constructionPhases.indexOf(phase) < currentPhaseIdx) phaseStatus = 'complete';
                            else if (constructionPhases.indexOf(phase) === currentPhaseIdx) phaseStatus = 'in_progress';
                          }

                          return (
                            <div key={phase.id} className="flex-shrink-0 text-center">
                              <div className={`w-8 h-8 rounded flex items-center justify-center text-xs font-bold ${
                                phaseStatus === 'complete' ? 'bg-slate-600 text-slate-300' :
                                phaseStatus === 'in_progress' ? 'bg-amber-500 text-amber-50' :
                                'bg-slate-700 text-slate-500'
                              }`}>
                                {phaseStatus === 'complete' && '\u2713'}
                                {phaseStatus === 'in_progress' && '\u25CF'}
                                {phaseStatus === 'not_started' && '\u25CB'}
                              </div>
                              <p className="text-xs text-slate-400 mt-1 w-8 truncate">{phase.name.slice(0, 3)}</p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* WORKSHOP TAB */}
        {activeTab === 'workshop' && (
          <div className="space-y-6 p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
              <h2 className="font-serif text-2xl font-bold text-amber-50 mb-2">Workshop Module Grid</h2>
              <p className="text-slate-400 mb-6">10 Integrated Palantir Workshop Control Tower Modules</p>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {workshopModules.map(module => (
                  <WorkshopModuleCard key={module.id} module={module} />
                ))}
              </div>

              {/* Workshop Statistics */}
              <div className="mt-8 pt-8 border-t border-slate-700 grid grid-cols-4 gap-4">
                <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                  <p className="text-xs text-slate-400 uppercase mb-2">Total Modules</p>
                  <p className="text-3xl font-serif font-bold text-amber-50">10</p>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                  <p className="text-xs text-slate-400 uppercase mb-2">Total Widgets</p>
                  <p className="text-3xl font-serif font-bold text-amber-50">{workshopModules.reduce((sum, m) => sum + m.widgets, 0)}</p>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                  <p className="text-xs text-slate-400 uppercase mb-2">Active Actions</p>
                  <p className="text-3xl font-serif font-bold text-amber-50">{workshopModules.reduce((sum, m) => sum + m.actions, 0)}</p>
                </div>
                <div className="bg-emerald-900/30 rounded-lg p-4 border border-emerald-700/50">
                  <p className="text-xs text-emerald-200 uppercase mb-2">System Status</p>
                  <p className="text-3xl font-serif font-bold text-emerald-400">100%</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* GOVERNED ACTIONS TAB */}
        {activeTab === 'governed-actions' && (
          <div className="space-y-6 p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
              <h2 className="font-serif text-2xl font-bold text-amber-50 mb-6">Governed Actions Console</h2>

              {/* Last Mile Gap Metrics */}
              <div className="grid grid-cols-5 gap-4 mb-6">
                <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                  <p className="text-xs text-slate-400 uppercase mb-2">Mean Time to Action</p>
                  <p className="text-2xl font-serif font-bold text-amber-50">{lastMileGapMetrics.meanTimeToAction}</p>
                </div>
                <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                  <p className="text-xs text-slate-400 uppercase mb-2">Actions/Day</p>
                  <p className="text-2xl font-serif font-bold text-amber-50">{lastMileGapMetrics.actionsPerDay}</p>
                </div>
                <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                  <p className="text-xs text-slate-400 uppercase mb-2">Gap Closure %</p>
                  <p className="text-2xl font-serif font-bold text-emerald-400">{lastMileGapMetrics.gapClosurePercent}%</p>
                </div>
                <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                  <p className="text-xs text-slate-400 uppercase mb-2">Alerts Responded</p>
                  <p className="text-2xl font-serif font-bold text-amber-50">{lastMileGapMetrics.alertsResponded}</p>
                </div>
                <div className="bg-amber-900/20 border border-amber-700/50 rounded-lg p-4">
                  <p className="text-xs text-amber-200 uppercase mb-2">Pending Actions</p>
                  <p className="text-2xl font-serif font-bold text-amber-50">{lastMileGapMetrics.pendingActions}</p>
                </div>
              </div>

              {/* Actions List */}
              <h3 className="text-sm font-semibold text-amber-50 mb-4 uppercase tracking-wider">Action Inventory</h3>
              <div className="space-y-3">
                {governedActions.map(action => (
                  <div key={action.id} className={`border rounded-lg p-4 ${
                    action.status === 'executing' ? 'bg-amber-900/20 border-amber-600/50' :
                    action.status === 'executed' ? 'bg-emerald-900/20 border-emerald-600/50' :
                    'bg-slate-800/50 border-slate-700'
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-amber-50">{action.name}</h4>
                        <p className="text-xs text-slate-400">Module: {action.module}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded text-xs font-semibold ${
                          action.status === 'executing' ? 'bg-amber-600/30 text-amber-200' :
                          action.status === 'executed' ? 'bg-emerald-600/30 text-emerald-200' :
                          'bg-slate-700 text-slate-300'
                        }`}>
                          {action.status.charAt(0).toUpperCase() + action.status.slice(1)}
                        </span>
                        <span className="text-xs text-slate-400 font-mono">{action.executions} runs</span>
                      </div>
                    </div>
                    <div className="text-xs text-slate-400">
                      <p><strong>Required Permissions:</strong> {action.permissions.join(', ')}</p>
                      <p className="mt-1"><strong>Trigger:</strong> {action.trigger}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TECHNOLOGY TAB */}
        {activeTab === 'technology' && (
          <div className="space-y-6 p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
              <h2 className="font-serif text-2xl font-bold text-amber-50 mb-6">Technology Ecosystem</h2>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                  <p className="text-xs text-slate-400 uppercase mb-2">Workshop Modules</p>
                  <p className="text-3xl font-serif font-bold text-amber-50">10</p>
                  <p className="text-xs text-slate-500 mt-2">{workshopModules.reduce((sum, m) => sum + m.widgets, 0)} widgets total</p>
                </div>
                <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                  <p className="text-xs text-slate-400 uppercase mb-2">Integrated Tools</p>
                  <p className="text-3xl font-serif font-bold text-amber-50">47</p>
                  <p className="text-xs text-slate-500 mt-2">All major construction platforms</p>
                </div>
                <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                  <p className="text-xs text-slate-400 uppercase mb-2">Controlled Actions</p>
                  <p className="text-3xl font-serif font-bold text-amber-50">30+</p>
                  <p className="text-xs text-slate-500 mt-2">Governed construction workflows</p>
                </div>
              </div>

              {/* Tool Categories */}
              <h3 className="text-sm font-semibold text-amber-50 mb-4 uppercase tracking-wider">Primary Integration Platforms</h3>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { name: 'Procore', category: 'Project Management' },
                  { name: 'ALICE', category: 'Schedule Intelligence' },
                  { name: 'Newmetrix', category: 'Safety & Sensing' },
                  { name: 'BIM 360', category: 'Design Collaboration' },
                  { name: 'Revit', category: 'Digital Twin' },
                  { name: 'EVM Analytics', category: 'Cost Control' }
                ].map((tool, i) => (
                  <div key={i} className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 hover:border-amber-600 transition-colors">
                    <h4 className="font-semibold text-amber-50">{tool.name}</h4>
                    <p className="text-xs text-slate-400 mt-1">{tool.category}</p>
                  </div>
                ))}
              </div>

              {/* Data Flow */}
              <h3 className="text-sm font-semibold text-amber-50 mb-4 uppercase tracking-wider">Real-Time Data Flow</h3>
              <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4 font-mono text-xs text-slate-400 space-y-1">
                <p>&#8594; Procore API: Project status, RFIs, documents (update: 5 min)</p>
                <p>&#8594; ALICE API: Schedule variance, critical path, predictions (update: 1 min)</p>
                <p>&#8594; Newmetrix Sensors: Temperature, GPS, alerts (update: 30 sec)</p>
                <p>&#8594; BIM 360 API: Issues, RFCs, defects (update: 10 min)</p>
                <p>&#8594; Field Mobile: Time tracking, photos, observations (update: 2 min)</p>
                <p className="text-amber-500 mt-2">All data normalized into unified decision context</p>
              </div>
            </div>
          </div>
        )}

        {/* COMMAND TAB */}
        {activeTab === 'command' && (
          <div className="space-y-6 p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
              <h2 className="font-serif text-2xl font-bold text-amber-50 mb-6">Command Center</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                  <p className="text-amber-50 font-semibold mb-2">Active Alerts</p>
                  <p className="text-3xl font-serif font-bold text-amber-50">{realTimeAlerts.length}</p>
                </div>
                <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
                  <p className="text-amber-50 font-semibold mb-2">Controlled Actions</p>
                  <p className="text-3xl font-serif font-bold text-amber-50">{governedActions.length}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
