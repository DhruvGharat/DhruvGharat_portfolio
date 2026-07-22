import React, { useState, useEffect } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { Cpu, Activity, ShieldCheck, Database, ArrowRight, Layers, RefreshCw, BarChart2 } from 'lucide-react';

const marketData = [
  { time: '09:30', ratio: 1.82, score: 745, alpha: 98.4 },
  { time: '10:00', ratio: 1.89, score: 752, alpha: 98.8 },
  { time: '10:30', ratio: 1.76, score: 760, alpha: 99.1 },
  { time: '11:00', ratio: 1.94, score: 758, alpha: 99.4 },
  { time: '11:30', ratio: 2.10, score: 765, alpha: 99.7 },
  { time: '12:00', ratio: 2.05, score: 772, alpha: 99.8 },
  { time: '12:30', ratio: 2.18, score: 780, alpha: 99.87 },
];

export const HeroVisualizer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'terminal' | 'langgraph'>('langgraph');
  const [activeNode, setActiveNode] = useState(0);

  // Cycle through LangGraph node highlights automatically
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveNode((prev) => (prev + 1) % 4);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const nodes = [
    { id: 0, title: 'Node 01: Router', desc: 'Ingestion & Schema Dispatch', color: 'border-[#00C2A8]', bg: 'bg-[#00C2A8]/10' },
    { id: 1, title: 'Node 02: Ratio Engine', desc: 'Deterministic Python Ratios', color: 'border-[#4F8EF7]', bg: 'bg-[#4F8EF7]/10' },
    { id: 2, title: 'Node 03: Narrative Agent', desc: 'LangChain LLM Synthesis', color: 'border-[#00E5FF]', bg: 'bg-[#00E5FF]/10' },
    { id: 3, title: 'Node 04: Verifier & Audit', desc: 'Grounding Verification & Log', color: 'border-emerald-400', bg: 'bg-emerald-400/10' },
  ];

  return (
    <div className="w-full rounded-2xl glass-panel border border-white/10 p-4 sm:p-5 shadow-2xl relative overflow-hidden group">
      {/* Glow highlight corner */}
      <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#00C2A8]/10 rounded-full blur-3xl pointer-events-none"></div>
      
      {/* Terminal Top Bar */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500/60"></div>
          <div className="w-3 h-3 rounded-full bg-amber-500/60"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500/60"></div>
          <span className="font-mono text-xs text-gray-400 pl-2">
            {activeTab === 'langgraph' ? 'langgraph_v0.2.1 :: execution_engine' : 'bloomberg_analytics :: credit_ratios'}
          </span>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center bg-[#0D1117] p-1 rounded-lg border border-white/10 text-xs font-mono">
          <button
            onClick={() => setActiveTab('langgraph')}
            className={`px-3 py-1 rounded-md transition-all flex items-center gap-1.5 ${
              activeTab === 'langgraph'
                ? 'bg-[#00C2A8]/20 text-[#00E5FF] border border-[#00C2A8]/30 font-semibold'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Cpu className="w-3.5 h-3.5" />
            <span>AI TOPOLOGY</span>
          </button>
          <button
            onClick={() => setActiveTab('terminal')}
            className={`px-3 py-1 rounded-md transition-all flex items-center gap-1.5 ${
              activeTab === 'terminal'
                ? 'bg-[#4F8EF7]/20 text-[#4F8EF7] border border-[#4F8EF7]/30 font-semibold'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <BarChart2 className="w-3.5 h-3.5" />
            <span>FINANCIAL ANALYTICS</span>
          </button>
        </div>
      </div>

      {/* TAB 1: LANGGRAPH MULTI-AGENT TOPOLOGY */}
      {activeTab === 'langgraph' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-mono text-gray-400">
            <span className="flex items-center gap-1.5 text-[#00E5FF]">
              <Layers className="w-4 h-4 text-[#00C2A8]" />
              LANGGRAPH 4-NODE PIPELINE
            </span>
            <span className="text-emerald-400 flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              LIVE PIPELINE ACTIVE
            </span>
          </div>

          {/* Node Pipeline Visualizer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-2">
            {nodes.map((node) => {
              const isActive = activeNode === node.id;
              return (
                <div
                  key={node.id}
                  onClick={() => setActiveNode(node.id)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
                    isActive
                      ? `${node.color} ${node.bg} shadow-lg shadow-[#00C2A8]/10 scale-[1.02]`
                      : 'border-white/5 bg-[#0D1117]/80 hover:border-white/20'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-xs font-bold ${isActive ? 'text-[#00E5FF]' : 'text-gray-400'}`}>
                      {node.title}
                    </span>
                    {isActive && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#00C2A8]/20 text-[#00C2A8] border border-[#00C2A8]/40 animate-pulse">
                        EXECUTING
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-gray-300 mt-1 font-sans">{node.desc}</p>
                  
                  {/* Subtle edge connecting animation */}
                  {node.id < 3 && (
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 sm:hidden text-gray-600">
                      ↓
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Realtime Execution Log Window */}
          <div className="bg-[#05080E] p-3 rounded-xl border border-white/10 font-mono text-[11px] space-y-1.5">
            <div className="flex items-center justify-between text-gray-500 border-b border-white/5 pb-1">
              <span>SYSTEM EVENT BUS</span>
              <span className="text-gray-400">STATE: MEMORY_CHECKPOINT_OK</span>
            </div>
            <div className="text-emerald-400 flex items-center gap-2">
              <span className="text-gray-600">[0.00s]</span>
              <span>[ROUTER] Ingested Financial Statement CSV. Dispatching to Python engine...</span>
            </div>
            <div className="text-[#00E5FF] flex items-center gap-2">
              <span className="text-gray-600">[0.42s]</span>
              <span>[RATIO_ENGINE] Computed Leverage: 1.25x | Debt/EBITDA: 1.25x | Coverage: 12.33x</span>
            </div>
            <div className="text-[#4F8EF7] flex items-center gap-2">
              <span className="text-gray-600">[1.15s]</span>
              <span>[VERIFIER] Grounding check: 100% numerical match. Lock audit trail #CR-94021</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BLOOMBERG FINANCIAL ANALYTICS */}
      {activeTab === 'terminal' && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="bg-[#0D1117] p-2.5 rounded-xl border border-white/10">
              <span className="text-[10px] font-mono text-gray-400 block">DEBT / EBITDA</span>
              <span className="text-base font-mono font-bold text-[#00C2A8]">1.25x</span>
              <span className="text-[10px] text-emerald-400 block">✓ Low Risk</span>
            </div>
            <div className="bg-[#0D1117] p-2.5 rounded-xl border border-white/10">
              <span className="text-[10px] font-mono text-gray-400 block">INTEREST COVERAGE</span>
              <span className="text-base font-mono font-bold text-[#4F8EF7]">12.33x</span>
              <span className="text-[10px] text-cyan-400 block">✓ Pristine Coverage</span>
            </div>
            <div className="bg-[#0D1117] p-2.5 rounded-xl border border-white/10">
              <span className="text-[10px] font-mono text-gray-400 block">CREDIT SCORE</span>
              <span className="text-base font-mono font-bold text-[#00E5FF]">780 / 850</span>
              <span className="text-[10px] text-emerald-400 block">AAA Tier Equivalent</span>
            </div>
          </div>

          {/* Area Chart Simulation */}
          <div className="h-44 w-full bg-[#0D1117]/80 rounded-xl p-2 border border-white/10 relative">
            <span className="absolute top-3 left-3 text-[10px] font-mono text-gray-400 z-10 flex items-center gap-1">
              <Activity className="w-3 h-3 text-[#00C2A8]" /> REAL-TIME MODEL CONFIDENCE & COVERAGE RATIO
            </span>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={marketData} margin={{ top: 20, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRatio" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00C2A8" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#00C2A8" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#4B5563" fontSize={10} tickLine={false} />
                <YAxis stroke="#4B5563" fontSize={10} tickLine={false} domain={[1.5, 2.5]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#161B22', borderColor: '#00C2A8', borderRadius: '8px', fontSize: '11px' }}
                />
                <Area type="monotone" dataKey="ratio" stroke="#00C2A8" strokeWidth={2} fillOpacity={1} fill="url(#colorRatio)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Footer System Status */}
      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-gray-400">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-[#00C2A8]" />
          DETERMINISTIC COMPUTE ENGINE
        </span>
        <span className="text-gray-500">PYDANTIC 2.0 • FASTAPI</span>
      </div>
    </div>
  );
};
