
import React from 'react';
import { Calculation } from '../types';
import { Clock, Trash2, ArrowRight } from 'lucide-react';

interface Props {
  history: Calculation[];
  onClear: () => void;
  onSelect: (calc: Calculation) => void;
}

export const HistorySidebar: React.FC<Props> = ({ history, onClear, onSelect }) => {
  return (
    <div className="flex flex-col h-full">
      <div className="p-6 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-2 text-slate-300 font-semibold">
          <Clock size={18} className="text-indigo-400" />
          <span>History</span>
        </div>
        <button 
          onClick={onClear}
          className="text-xs text-slate-500 hover:text-red-400 flex items-center gap-1 transition-colors"
        >
          <Trash2 size={14} />
          Clear
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-500 opacity-50 space-y-2">
            <Clock size={40} strokeWidth={1} />
            <p className="text-sm">No calculations yet</p>
          </div>
        ) : (
          history.map((calc) => (
            <button
              key={calc.id}
              onClick={() => onSelect(calc)}
              className="w-full p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all text-left group"
            >
              <div className="text-xs text-slate-500 mb-2 mono-font">
                {new Date(calc.timestamp).toLocaleTimeString()}
              </div>
              <div className="text-sm text-slate-400 truncate mb-1 mono-font">
                {calc.expression}
              </div>
              <div className="flex items-center justify-between">
                <div className="text-lg font-bold text-white mono-font">
                  {calc.result}
                </div>
                <ArrowRight size={14} className="text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
};
