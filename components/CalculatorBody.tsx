
import React, { useState, useEffect } from 'react';
import { Calculation, CalculatorMode } from '../types';
import { Delete, RotateCcw, Equal } from 'lucide-react';

interface Props {
  mode: CalculatorMode;
  onCalculate: (calc: Calculation) => void;
  externalExpr?: string;
}

export const CalculatorBody: React.FC<Props> = ({ mode, onCalculate, externalExpr }) => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [isReset, setIsReset] = useState(true);

  useEffect(() => {
    if (externalExpr) {
      setDisplay(externalExpr);
      setIsReset(false);
    }
  }, [externalExpr]);

  const handleInput = (val: string) => {
    if (isReset) {
      setDisplay(val);
      setIsReset(false);
    } else {
      setDisplay(prev => (prev === '0' ? val : prev + val));
    }
  };

  const clear = () => {
    setDisplay('0');
    setEquation('');
    setIsReset(true);
  };

  const backspace = () => {
    if (display.length === 1) {
      setDisplay('0');
      setIsReset(true);
    } else {
      setDisplay(prev => prev.slice(0, -1));
    }
  };

  const calculate = () => {
    try {
      // Basic safety: replace user-friendly symbols with JS math
      let sanitized = display
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/π/g, 'Math.PI')
        .replace(/e/g, 'Math.E')
        .replace(/sin\(/g, 'Math.sin(')
        .replace(/cos\(/g, 'Math.cos(')
        .replace(/tan\(/g, 'Math.tan(')
        .replace(/log\(/g, 'Math.log10(')
        .replace(/ln\(/g, 'Math.log(')
        .replace(/√\(/g, 'Math.sqrt(');

      // Using Function instead of eval for slightly better practice in SPAs
      const result = new Function(`return ${sanitized}`)().toString();
      
      const newCalc: Calculation = {
        id: Date.now().toString(),
        expression: display,
        result,
        timestamp: Date.now()
      };
      
      onCalculate(newCalc);
      setEquation(display + ' =');
      setDisplay(result);
      setIsReset(true);
    } catch (e) {
      setDisplay('Error');
      setIsReset(true);
    }
  };

  const Button = ({ label, onClick, className = "", variant = "default" }: any) => {
    const variants: any = {
      default: "bg-slate-800/50 hover:bg-slate-700/50 text-slate-200",
      accent: "bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/20 shadow-lg",
      op: "bg-slate-700/50 hover:bg-indigo-500/20 hover:text-indigo-400 text-indigo-300",
      danger: "bg-red-500/10 hover:bg-red-500/20 text-red-400",
    };

    return (
      <button 
        onClick={onClick}
        className={`h-14 lg:h-16 rounded-2xl font-semibold text-lg transition-all active:scale-95 ${variants[variant]} ${className}`}
      >
        {label}
      </button>
    );
  };

  return (
    <div className="glass-panel rounded-3xl p-6 shadow-2xl flex flex-col gap-6">
      {/* Display */}
      <div className="bg-slate-900/50 rounded-2xl p-6 text-right flex flex-col justify-end min-h-[140px] border border-white/5">
        <div className="text-slate-500 text-sm font-medium mb-1 h-5 truncate mono-font">
          {equation}
        </div>
        <div className="text-4xl lg:text-5xl font-bold text-white mono-font truncate">
          {display}
        </div>
      </div>

      {/* Grid */}
      <div className={`grid gap-3 ${mode === 'scientific' ? 'grid-cols-5' : 'grid-cols-4'}`}>
        {/* Scientific Row - Visible only in Scientific Mode */}
        {mode === 'scientific' && (
          <>
            <Button label="sin" onClick={() => handleInput('sin(')} variant="op" className="text-sm" />
            <Button label="cos" onClick={() => handleInput('cos(')} variant="op" className="text-sm" />
            <Button label="tan" onClick={() => handleInput('tan(')} variant="op" className="text-sm" />
            <Button label="π" onClick={() => handleInput('π')} variant="op" />
            <Button label="e" onClick={() => handleInput('e')} variant="op" />
            
            <Button label="log" onClick={() => handleInput('log(')} variant="op" className="text-sm" />
            <Button label="ln" onClick={() => handleInput('ln(')} variant="op" className="text-sm" />
            <Button label="√" onClick={() => handleInput('√(')} variant="op" />
            <Button label="(" onClick={() => handleInput('(')} variant="op" />
            <Button label=")" onClick={() => handleInput(')')} variant="op" />
          </>
        )}

        {/* Standard Layout */}
        <Button label={<RotateCcw size={20} className="mx-auto" />} onClick={clear} variant="danger" />
        <Button label="%" onClick={() => handleInput('/100')} variant="op" />
        <Button label={<Delete size={20} className="mx-auto" />} onClick={backspace} variant="op" />
        <Button label="÷" onClick={() => handleInput('÷')} variant="op" className="text-2xl" />

        <Button label="7" onClick={() => handleInput('7')} />
        <Button label="8" onClick={() => handleInput('8')} />
        <Button label="9" onClick={() => handleInput('9')} />
        <Button label="×" onClick={() => handleInput('×')} variant="op" className="text-2xl" />

        <Button label="4" onClick={() => handleInput('4')} />
        <Button label="5" onClick={() => handleInput('5')} />
        <Button label="6" onClick={() => handleInput('6')} />
        <Button label="-" onClick={() => handleInput('-')} variant="op" className="text-2xl" />

        <Button label="1" onClick={() => handleInput('1')} />
        <Button label="2" onClick={() => handleInput('2')} />
        <Button label="3" onClick={() => handleInput('3')} />
        <Button label="+" onClick={() => handleInput('+')} variant="op" className="text-2xl" />

        <Button label="0" onClick={() => handleInput('0')} className={`${mode === 'scientific' ? 'col-span-1' : 'col-span-2'}`} />
        <Button label="." onClick={() => handleInput('.')} />
        <Button label={<Equal size={24} className="mx-auto" />} onClick={calculate} variant="accent" className={`${mode === 'scientific' ? 'col-span-2' : 'col-span-1'}`} />
      </div>
    </div>
  );
};
