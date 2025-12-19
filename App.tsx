
import React, { useState, useCallback, useEffect } from 'react';
import { CalculatorBody } from './components/CalculatorBody';
import { HistorySidebar } from './components/HistorySidebar';
import { AIAssistant } from './components/AIAssistant';
import { Calculation, CalculatorMode } from './types';
import { Calculator, History, Sparkles, Sidebar as SidebarIcon } from 'lucide-react';

const App: React.FC = () => {
  const [history, setHistory] = useState<Calculation[]>([]);
  const [currentExpr, setCurrentExpr] = useState('0');
  const [mode, setMode] = useState<CalculatorMode>('standard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const addToHistory = useCallback((calc: Calculation) => {
    setHistory(prev => [calc, ...prev].slice(0, 50));
  }, []);

  const clearHistory = () => setHistory([]);

  return (
    <div className="flex h-screen w-full bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* Sidebar Overlay for Mobile */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* History Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-80 glass-panel border-r border-white/5 
        transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <HistorySidebar 
          history={history} 
          onClear={clearHistory} 
          onSelect={(calc) => setCurrentExpr(calc.result)}
        />
      </aside>

      {/* Main Calculator Workspace */}
      <main className="flex-1 flex flex-col relative overflow-y-auto">
        {/* Navigation Header */}
        <header className="h-16 px-6 flex items-center justify-between border-b border-white/5 shrink-0">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-white/5 rounded-lg lg:hidden"
            >
              <SidebarIcon size={20} />
            </button>
            <div className="bg-indigo-500/20 p-2 rounded-lg">
              <Calculator className="text-indigo-400" size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight">NovaCalc AI</h1>
          </div>

          <nav className="flex items-center gap-2 bg-slate-900/50 p-1 rounded-xl border border-white/5">
            <button 
              onClick={() => setMode('standard')}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${mode === 'standard' ? 'bg-indigo-500 text-white shadow-lg' : 'hover:bg-white/5 text-slate-400'}`}
            >
              Standard
            </button>
            <button 
              onClick={() => setMode('scientific')}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${mode === 'scientific' ? 'bg-indigo-500 text-white shadow-lg' : 'hover:bg-white/5 text-slate-400'}`}
            >
              Scientific
            </button>
            <button 
              onClick={() => setMode('ai')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${mode === 'ai' ? 'bg-purple-500 text-white shadow-lg' : 'hover:bg-white/5 text-slate-400'}`}
            >
              <Sparkles size={14} />
              AI Solver
            </button>
          </nav>
        </header>

        <div className="flex-1 flex flex-col lg:flex-row p-6 gap-6 max-w-6xl mx-auto w-full">
          {/* Calculator Component */}
          <div className="w-full lg:w-3/5 flex flex-col gap-6">
            <CalculatorBody 
              mode={mode} 
              onCalculate={addToHistory} 
              externalExpr={currentExpr}
            />
          </div>

          {/* AI Insights Panel */}
          <div className="w-full lg:w-2/5 h-full">
            <AIAssistant lastCalculation={history[0]} mode={mode} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
