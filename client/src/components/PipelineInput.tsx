import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Play, RefreshCw } from 'lucide-react';

interface PipelineInputProps {
  prompt: string;
  setPrompt: (val: string) => void;
  loading: boolean;
  onExecute: () => void;
}

export const PipelineInput: React.FC<PipelineInputProps> = ({ prompt, setPrompt, loading, onExecute }) => {
  return (
    <div className="bg-slate-900/30 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-2xl flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={16} className="text-sky-400" />
          <h2 className="text-slate-200 text-sm font-semibold">Define Feature Objective</h2>
        </div>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full h-32 p-4 bg-slate-950/80 text-slate-300 border border-slate-800/80 rounded-xl text-sm focus:border-sky-500/50 outline-none transition-colors duration-200 leading-relaxed resize-none"
          placeholder="Describe what you want the multi-agent system to build..."
        />
      </div>
      <motion.button
        whileHover={{ scale: loading ? 1 : 1.01 }}
        whileTap={{ scale: loading ? 1 : 0.99 }}
        onClick={onExecute}
        disabled={loading}
        className={`w-full mt-4 p-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-lg text-white ${
          loading 
            ? 'bg-slate-800 cursor-not-allowed border border-slate-700/50' 
            : 'bg-linear-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 shadow-sky-500/10'
        }`}
      >
        {loading ? (
          <>
            <RefreshCw size={16} className="animate-spin" />
            Graph Execution Active...
          </>
        ) : (
          <>
            <Play size={14} className="fill-white" />
            Deploy System Graph
          </>
        )}
      </motion.button>
    </div>
  );
};