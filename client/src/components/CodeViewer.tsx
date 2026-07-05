import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, Layers, CheckCircle, AlertTriangle, Copy, Check } from 'lucide-react';

interface CodeViewerProps {
  finalCode: string;
  architectureBlueprint: string;
  isVerified: boolean;
  totalLoops: number;
}

export const CodeViewer: React.FC<CodeViewerProps> = ({ finalCode, architectureBlueprint, isVerified, totalLoops }) => {
  const [activeTab, setActiveTab] = useState<'code' | 'blueprint'>('code');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const textToCopy = activeTab === 'code' ? finalCode : architectureBlueprint;
    if (!textToCopy) return;
    
    await navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl overflow-hidden flex flex-col shadow-2xl backdrop-blur-xl h-full">
      {/* Control Strip Header */}
      <div className="bg-slate-950/80 border-b border-slate-800/40 flex justify-between items-center px-3 shrink-0">
        <div className="flex">
          <button
            onClick={() => setActiveTab('code')}
            className={`flex items-center gap-2 py-3.5 px-4 text-xs font-bold border-b-2 transition-all ${
              activeTab === 'code' ? 'border-sky-400 text-sky-400 bg-slate-900/30' : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            <Code2 size={14} /> Output Source Assets
          </button>
          <button
            onClick={() => setActiveTab('blueprint')}
            className={`flex items-center gap-2 py-3.5 px-4 text-xs font-bold border-b-2 transition-all ${
              activeTab === 'blueprint' ? 'border-sky-400 text-sky-400 bg-slate-900/30' : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            <Layers size={14} /> PM Architecture Specs
          </button>
        </div>

        {/* Dynamic Interactive Copy Button Feature */}
        {((activeTab === 'code' && finalCode) || (activeTab === 'blueprint' && architectureBlueprint)) && (
          <button 
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 rounded-lg mr-2 transition-colors duration-150"
          >
            {copied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        )}
      </div>

      <div className="p-6 grow flex flex-col gap-4 overflow-hidden">
        {finalCode && (
          <div className="flex gap-3 shrink-0">
            <div className="bg-slate-950/60 border border-slate-800/60 px-3 py-1.5 rounded-lg text-xs flex items-center gap-2">
              {isVerified ? <CheckCircle size={14} className="text-emerald-400" /> : <AlertTriangle size={14} className="text-rose-400" />}
              <span className="text-slate-500">Validation Check:</span>
              <strong className={isVerified ? 'text-emerald-400' : 'text-rose-400'}>
                {isVerified ? "Passed Verification" : "Halted Loop Exceptions"}
              </strong>
            </div>
            <div className="bg-slate-950/60 border border-slate-800/60 px-3 py-1.5 rounded-lg text-xs flex items-center gap-2 text-slate-300">
              <span className="text-slate-500">Self-Correction Passes:</span>
              <strong>{totalLoops}</strong>
            </div>
          </div>
        )}

        {/* Independent Right Scroll Sandbox Sandbox Code Editor */}
        <div className="grow bg-slate-950 border border-slate-800/60 rounded-xl overflow-y-auto shadow-inner relative">
          <AnimatePresence mode="wait">
            {activeTab === 'code' ? (
              <motion.pre 
                key="code"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="m-0 p-5 text-emerald-400 text-xs font-mono leading-relaxed whitespace-pre-wrap select-all"
              >
                <code>{finalCode || "// Verification assets will cleanly display compile sequences dynamically..."}</code>
              </motion.pre>
            ) : (
              <motion.pre 
                key="blueprint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="m-0 p-5 text-slate-400 text-xs font-mono leading-relaxed whitespace-pre-wrap"
              >
                <code>{architectureBlueprint || "// Architectural layout specs from PM node will generate output tracks..."}</code>
              </motion.pre>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};