import React from 'react';
import { Activity, ShieldCheck, Cpu, Database, Zap } from 'lucide-react';

export const HeaderTicker: React.FC = () => {
  const tickerItems = [
    { label: 'LANGGRAPH MULTI-AGENT', val: 'ACTIVE (4 NODES)', color: 'text-brand-primary' },
    { label: 'CREDIT-RATIO ENGINE', val: 'DETERMINISTIC (0.00% HALLUCINATION)', color: 'text-brand-highlight' },
    { label: 'TATTVA ML ACCURACY', val: '99.87% RANDOM FOREST', color: 'text-brand-secondary' },
    { label: 'RAG INFERENCE LATENCY', val: '14.2ms', color: 'text-brand-primary' },
    { label: 'XIE ERP AUTOMATION', val: '95% TIME SAVED', color: 'text-emerald-400' },
    { label: 'SYSTEM VERIFICATION', val: 'PYDANTIC GROUNDED', color: 'text-cyan-300' },
    { label: 'LOCATION', val: 'MUMBAI, INDIA (IST +5:30)', color: 'text-gray-300' },
    { label: 'INSTITUTIONAL STATUS', val: 'READY FOR ENTERPRISE AI', color: 'text-brand-primary' },
  ];

  return (
    <div className="w-full bg-[#05080E] border-b border-white/5 py-1.5 px-4 text-xs font-mono text-gray-400 overflow-hidden select-none z-50 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2 shrink-0 pr-4 bg-[#05080E] z-10 border-r border-white/10">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00C2A8] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00C2A8]"></span>
          </span>
          <span className="text-[11px] tracking-wider text-gray-300 font-semibold uppercase flex items-center gap-1">
            <Activity className="w-3 h-3 text-[#00C2A8]" /> TELEMETRY STREAM
          </span>
        </div>

        <div className="overflow-hidden flex-1 relative flex items-center">
          <div className="flex space-x-8 animate-ticker whitespace-nowrap">
            {tickerItems.concat(tickerItems).map((item, idx) => (
              <div key={idx} className="inline-flex items-center space-x-2 text-[11px]">
                <span className="text-gray-500 font-semibold">{item.label}:</span>
                <span className={`font-mono font-medium ${item.color}`}>{item.val}</span>
                <span className="text-gray-700">|</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden lg:flex items-center space-x-3 shrink-0 pl-4 bg-[#05080E] z-10 border-l border-white/10 text-[11px]">
          <span className="text-gray-400 flex items-center gap-1">
            <ShieldCheck className="w-3 h-3 text-[#00C2A8]" /> VERIFIED CODEBASE
          </span>
        </div>
      </div>
    </div>
  );
};
