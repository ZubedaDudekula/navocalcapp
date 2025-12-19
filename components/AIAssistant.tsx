
import React, { useState, useEffect } from 'react';
import { Calculation, AIInsight, CalculatorMode } from '../types';
import { getMathInsight, solveWordProblem } from '../services/geminiService';
import { Sparkles, Loader2, BookOpen, BrainCircuit, CheckCircle2, MessageSquare } from 'lucide-react';

interface Props {
  lastCalculation?: Calculation;
  mode: CalculatorMode;
}

export const AIAssistant: React.FC<Props> = ({ lastCalculation, mode }) => {
  const [insight, setInsight] = useState<AIInsight | null>(null);
  const [loading, setLoading] = useState(false);
  const [problem, setProblem] = useState('');
  const [wordSolution, setWordSolution] = useState<string | null>(null);

  useEffect(() => {
    if (mode !== 'ai' && lastCalculation) {
      handleGetInsight();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lastCalculation?.id]);

  const handleGetInsight = async () => {
    if (!lastCalculation) return;
    setLoading(true);
    try {
      const data = await getMathInsight(lastCalculation.expression, lastCalculation.result);
      setInsight(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSolveWordProblem = async () => {
    if (!problem.trim()) return;
    setLoading(true);
    try {
      const sol = await solveWordProblem(problem);
      setWordSolution(sol);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (mode === 'ai') {
    return (
      <div className="glass-panel rounded-3xl p-6 h-full flex flex-col gap-6 border-indigo-500/20 shadow-xl shadow-indigo-500/5">
        <div className="flex items-center gap-3">
          <div className="bg-purple-500/20 p-2 rounded-xl">
            <BrainCircuit className="text-purple-400" size={24} />
          </div>
          <div>
            <h2 className="font-bold text-lg">AI Word Problem Solver</h2>
            <p className="text-xs text-slate-400">Powered by Gemini Pro</p>
          </div>
        </div>

        <div className="space-y-4 flex-1 flex flex-col">
          <textarea
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            placeholder="Type your mathematical word problem here... (e.g., 'If a train travels at 60mph for 3 hours...')"
            className="w-full flex-1 bg-slate-900/50 rounded-2xl p-4 border border-white/5 focus:border-indigo-500/50 focus:outline-none transition-colors resize-none text-sm leading-relaxed"
          />
          
          <button
            onClick={handleSolveWordProblem}
            disabled={loading || !problem.trim()}
            className="w-full py-4 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:hover:bg-purple-600 text-white rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-900/20"
          >
            {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
            {loading ? 'Analyzing...' : 'Solve Problem'}
          </button>
        </div>

        {wordSolution && (
          <div className="mt-4 bg-slate-900/80 rounded-2xl p-4 border border-purple-500/20 max-h-[300px] overflow-y-auto">
             <div className="flex items-center gap-2 text-purple-400 font-semibold text-sm mb-3">
               <MessageSquare size={16} />
               Solution:
             </div>
             <div className="text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
               {wordSolution}
             </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-3xl p-6 h-full flex flex-col border-white/5">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-indigo-500/20 p-2 rounded-xl">
          <Sparkles className="text-indigo-400" size={24} />
        </div>
        <div>
          <h2 className="font-bold text-lg">Intelligent Insight</h2>
          <p className="text-xs text-slate-400">Step-by-step breakdown</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3 text-slate-500">
            <Loader2 className="animate-spin" size={32} />
            <p className="text-sm">Calculating insights...</p>
          </div>
        ) : insight ? (
          <>
            <section className="space-y-3">
              <div className="flex items-center gap-2 text-indigo-300 font-semibold text-sm uppercase tracking-wider">
                <BookOpen size={16} />
                <span>Concept</span>
              </div>
              <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                <p className="text-slate-200 font-medium">{insight.concept}</p>
              </div>
            </section>

            <section className="space-y-3">
              <div className="flex items-center gap-2 text-indigo-300 font-semibold text-sm uppercase tracking-wider">
                <BrainCircuit size={16} />
                <span>Explanation</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed px-1">
                {insight.explanation}
              </p>
            </section>

            <section className="space-y-3">
              <div className="flex items-center gap-2 text-indigo-300 font-semibold text-sm uppercase tracking-wider">
                <CheckCircle2 size={16} />
                <span>Detailed Steps</span>
              </div>
              <div className="space-y-2">
                {insight.steps.map((step, idx) => (
                  <div key={idx} className="flex gap-3 group">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/10 text-indigo-400 text-xs flex items-center justify-center border border-indigo-500/20 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                      {idx + 1}
                    </span>
                    <p className="text-slate-400 text-sm py-0.5">{step}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 gap-3 text-slate-600">
            <BrainCircuit size={48} strokeWidth={1} />
            <p className="text-sm text-center">Solve a problem to see <br/> AI-powered insights here</p>
          </div>
        )}
      </div>
    </div>
  );
};
