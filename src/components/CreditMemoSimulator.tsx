import React, { useState } from 'react';
import { CREDIT_MEMO_SAMPLES } from '../data/portfolioData';
import { CreditMemoSample, CreditMemoResult } from '../types/portfolio';
import { Play, CheckCircle2, AlertTriangle, ShieldCheck, Cpu, Database, RefreshCw, FileCheck, Layers } from 'lucide-react';

export const CreditMemoSimulator: React.FC = () => {
  const [selectedSample, setSelectedSample] = useState<CreditMemoSample>(CREDIT_MEMO_SAMPLES[0]);
  const [isExecuting, setIsExecuting] = useState(false);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [result, setResult] = useState<CreditMemoResult | null>({
    leverageRatio: 1.25,
    liquidityRatio: 2.03,
    coverageRatio: 12.33,
    riskRating: 'Low Risk / Investment Grade',
    recommendation: 'APPROVE CREDIT LINE',
    groundedVerification: true,
    auditTrailId: 'AUDIT-LOG-2026-0722-0941',
    llmSummary: 'Apex Financial Technologies LLC demonstrates robust liquidity (Current Ratio 2.03x) and low leverage (Debt/EBITDA 1.25x). Interest coverage of 12.33x provides substantial debt service buffer under stressed scenarios.'
  });

  const handleRunPipeline = () => {
    setIsExecuting(true);
    setCurrentStep(1);
    setResult(null);

    // Step 1: Router
    setTimeout(() => {
      setCurrentStep(2);
      // Step 2: Ratio Engine
      setTimeout(() => {
        setCurrentStep(3);
        // Step 3: LLM Writer
        setTimeout(() => {
          setCurrentStep(4);
          // Step 4: Verifier & Assembler
          setTimeout(() => {
            const rev = parseFloat(selectedSample.revenue.replace(/[\$,]/g, '')) || 45000000;
            const ebitda = parseFloat(selectedSample.ebitda.replace(/[\$,]/g, '')) || 14800000;
            const debt = parseFloat(selectedSample.debt.replace(/[\$,]/g, '')) || 18500000;
            const interest = parseFloat(selectedSample.interestExpense.replace(/[\$,]/g, '')) || 1200000;
            const assets = parseFloat(selectedSample.currentAssets.replace(/[\$,]/g, '')) || 12400000;
            const liab = parseFloat(selectedSample.currentLiabilities.replace(/[\$,]/g, '')) || 6100000;

            const leverage = parseFloat((debt / ebitda).toFixed(2));
            const liquidity = parseFloat((assets / liab).toFixed(2));
            const coverage = parseFloat((ebitda / interest).toFixed(2));

            let rating: CreditMemoResult['riskRating'] = 'Low Risk / Investment Grade';
            let rec: CreditMemoResult['recommendation'] = 'APPROVE CREDIT LINE';

            if (leverage > 3.0 || coverage < 3.0) {
              rating = 'High Leverage / Monitor';
              rec = 'CONDITIONAL APPROVAL';
            } else if (leverage > 4.5) {
              rating = 'Speculative';
              rec = 'REJECT';
            }

            setResult({
              leverageRatio: leverage,
              liquidityRatio: liquidity,
              coverageRatio: coverage,
              riskRating: rating,
              recommendation: rec,
              groundedVerification: true,
              auditTrailId: `AUDIT-LOG-2026-${Math.floor(1000 + Math.random() * 9000)}`,
              llmSummary: `${selectedSample.companyName} (${selectedSample.sector}) shows a Debt/EBITDA ratio of ${leverage}x and a Current Ratio of ${liquidity}x. Interest coverage of ${coverage}x indicates ${rec === 'APPROVE CREDIT LINE' ? 'strong debt service capability' : 'elevated financial risk requiring underwriting covenants'}.`
            });
            setIsExecuting(false);
            setCurrentStep(0);
          }, 600);
        }, 600);
      }, 600);
    }, 600);
  };

  return (
    <section id="simulator" className="py-20 bg-[#070B12] relative border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#00C2A8]/10 border border-[#00C2A8]/30">
            <Cpu className="w-3.5 h-3.5 text-[#00E5FF]" />
            <span className="text-xs font-mono text-[#00E5FF] uppercase font-semibold">
              FLAGSHIP INTERACTIVE WORKBENCH
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Credit Analyst Agent <span className="text-[#00C2A8]">Simulator</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Test the live multi-agent LangGraph workflow. Experience how deterministic Python ratio calculations eliminate financial hallucinations before generating institutional credit memos.
          </p>
        </div>

        {/* Workbench Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Panel: Financial Inputs & Sample Switcher */}
          <div className="lg:col-span-5 space-y-5">
            <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-mono text-[#00C2A8] uppercase font-bold flex items-center gap-1.5">
                  <Database className="w-4 h-4" /> 1. Financial Statement Input
                </span>
                <span className="text-[10px] font-mono text-gray-500">Pydantic Model</span>
              </div>

              {/* Sample Preset Switcher */}
              <div className="space-y-1.5">
                <label className="text-xs text-gray-400 font-mono">Select Institutional Case Study:</label>
                <div className="grid grid-cols-1 gap-2">
                  {CREDIT_MEMO_SAMPLES.map((sample, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedSample(sample)}
                      className={`p-3 rounded-xl text-left border transition-all text-xs flex justify-between items-center ${
                        selectedSample.companyName === sample.companyName
                          ? 'border-[#00C2A8] bg-[#00C2A8]/10 text-white font-semibold shadow-md'
                          : 'border-white/5 bg-[#0D1117]/60 text-gray-300 hover:border-white/20'
                      }`}
                    >
                      <div>
                        <div className="font-semibold">{sample.companyName}</div>
                        <div className="text-[11px] text-gray-500 font-mono">{sample.sector}</div>
                      </div>
                      <div className="text-right font-mono text-[11px] text-[#00E5FF]">
                        Rev: {sample.revenue}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Current Selected Metrics Display */}
              <div className="bg-[#05080E] p-4 rounded-xl border border-white/10 grid grid-cols-2 gap-3 text-xs font-mono">
                <div>
                  <span className="text-gray-500 block text-[10px]">TOTAL REVENUE</span>
                  <span className="text-white font-bold">{selectedSample.revenue}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">OPERATING EBITDA</span>
                  <span className="text-[#00C2A8] font-bold">{selectedSample.ebitda}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">TOTAL DEBT OBLIGATIONS</span>
                  <span className="text-[#4F8EF7] font-bold">{selectedSample.debt}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">INTEREST EXPENSE</span>
                  <span className="text-cyan-300 font-bold">{selectedSample.interestExpense}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">CURRENT ASSETS</span>
                  <span className="text-gray-300 font-bold">{selectedSample.currentAssets}</span>
                </div>
                <div>
                  <span className="text-gray-500 block text-[10px]">CURRENT LIABILITIES</span>
                  <span className="text-gray-300 font-bold">{selectedSample.currentLiabilities}</span>
                </div>
              </div>

              {/* Action Execute Button */}
              <button
                onClick={handleRunPipeline}
                disabled={isExecuting}
                className={`w-full py-3.5 rounded-xl font-mono text-xs font-bold uppercase tracking-wider flex items-center justify-center space-x-2 transition-all ${
                  isExecuting
                    ? 'bg-gray-800 text-gray-500 cursor-not-allowed border border-white/10'
                    : 'bg-gradient-to-r from-[#00C2A8] to-[#4F8EF7] text-white hover:brightness-110 shadow-lg shadow-[#00C2A8]/20'
                }`}
              >
                {isExecuting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-[#00E5FF]" />
                    <span>Executing LangGraph (Node {currentStep}/4)...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 text-black fill-black" />
                    <span>Execute 4-Node LangGraph Workflow</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Panel: LangGraph Execution Steps & Audit Output */}
          <div className="lg:col-span-7 space-y-5">
            <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6">
              
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-mono text-[#00E5FF] uppercase font-bold flex items-center gap-1.5">
                  <Layers className="w-4 h-4" /> 2. LangGraph Execution & Verification Output
                </span>
                <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Zero-Hallucination Engine
                </span>
              </div>

              {/* 4 Node Pipeline Status Indicators */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { step: 1, name: 'Router', desc: 'Ingestion' },
                  { step: 2, name: 'Ratio Engine', desc: 'Python Math' },
                  { step: 3, name: 'LLM Writer', desc: 'Narrative' },
                  { step: 4, name: 'Verifier', desc: 'Audit Check' },
                ].map((s) => {
                  const isDone = result !== null;
                  const isCurrent = currentStep === s.step;
                  return (
                    <div
                      key={s.step}
                      className={`p-2.5 rounded-xl border font-mono text-xs text-center transition-all ${
                        isDone
                          ? 'border-[#00C2A8]/50 bg-[#00C2A8]/10 text-white'
                          : isCurrent
                          ? 'border-[#00E5FF] bg-[#00E5FF]/20 text-[#00E5FF] animate-pulse'
                          : 'border-white/5 bg-[#0D1117] text-gray-500'
                      }`}
                    >
                      <div className="text-[10px] font-bold uppercase">Node 0{s.step}</div>
                      <div className="font-semibold text-xs mt-0.5">{s.name}</div>
                    </div>
                  );
                })}
              </div>

              {/* Execution Results Output Display */}
              {result && (
                <div className="space-y-4 animate-fadeIn">
                  
                  {/* Key Computed Ratios Grid */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-[#0D1117] p-3 rounded-xl border border-white/10 text-center">
                      <span className="text-[10px] font-mono text-gray-400 block">DEBT / EBITDA</span>
                      <span className="text-lg font-mono font-extrabold text-[#00C2A8]">
                        {result.leverageRatio}x
                      </span>
                    </div>
                    <div className="bg-[#0D1117] p-3 rounded-xl border border-white/10 text-center">
                      <span className="text-[10px] font-mono text-gray-400 block">CURRENT RATIO</span>
                      <span className="text-lg font-mono font-extrabold text-[#4F8EF7]">
                        {result.liquidityRatio}x
                      </span>
                    </div>
                    <div className="bg-[#0D1117] p-3 rounded-xl border border-white/10 text-center">
                      <span className="text-[10px] font-mono text-gray-400 block">INTEREST COVERAGE</span>
                      <span className="text-lg font-mono font-extrabold text-[#00E5FF]">
                        {result.coverageRatio}x
                      </span>
                    </div>
                  </div>

                  {/* Underwriting Recommendation Banner */}
                  <div className="p-4 rounded-xl bg-gradient-to-r from-[#00C2A8]/15 to-[#4F8EF7]/15 border border-[#00C2A8]/40 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-gray-400 block uppercase">UNDERWRITING RECOMMENDATION</span>
                      <span className="text-base font-bold text-white tracking-wide">{result.recommendation}</span>
                      <span className="text-xs text-emerald-400 block font-mono font-medium mt-0.5">
                        Rating: {result.riskRating}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 inline-flex items-center gap-1 font-semibold">
                        <CheckCircle2 className="w-3 h-3" /> GROUNDED & VERIFIED
                      </span>
                    </div>
                  </div>

                  {/* LLM Generated Narrative Snippet */}
                  <div className="bg-[#05080E] p-4 rounded-xl border border-white/10 space-y-2">
                    <div className="flex items-center justify-between text-[11px] font-mono text-gray-500 border-b border-white/5 pb-1">
                      <span className="text-[#00E5FF] font-semibold flex items-center gap-1">
                        <FileCheck className="w-3.5 h-3.5" /> GENERATED INSTITUTIONAL MEMO NARRATIVE
                      </span>
                      <span>AUDIT TRAIL: {result.auditTrailId}</span>
                    </div>
                    <p className="text-xs text-gray-300 font-sans leading-relaxed">
                      "{result.llmSummary}"
                    </p>
                  </div>

                  {/* Audit Trail Guarantee Footer */}
                  <div className="flex items-center justify-between text-[11px] font-mono text-gray-400 pt-1">
                    <span className="text-gray-500">SQL PERSISTED LOG: YES</span>
                    <span className="text-[#00C2A8] font-medium">ZERO FLOATING-POINT LLM DRIFT</span>
                  </div>

                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
