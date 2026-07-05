import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, RefreshCw, Cpu } from 'lucide-react';

interface TraceStreamProps {
  loading: boolean;
  messageLogs: string[] | undefined;
}

export const TraceStream: React.FC<TraceStreamProps> = ({ loading, messageLogs }) => {
  return (
    <div className="bg-slate-900/30 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl shadow-2xl flex flex-col h-full overflow-hidden">
      <div className="flex items-center gap-2.5 border-b border-slate-800/50 pb-4 mb-4 shrink-0">
        <Terminal size={18} className="text-sky-400" />
        <h3 className="font-semibold text-sm text-slate-200">State Graph Event Trace</h3>
      </div>

      {/* Independent Left Scroll Area */}
      <div className="grow overflow-y-auto space-y-4 pr-1 scrollbar-thin">
        <AnimatePresence>
          {loading && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex gap-3 p-4 bg-sky-500/5 border border-dashed border-sky-500/20 rounded-xl"
            >
              <RefreshCw size={16} className="text-sky-400 animate-spin mt-0.5" />
              <div className="text-sm">
                <p className="text-sky-400 font-semibold">Streaming LangGraph Channels</p>
                <p className="text-slate-500 text-xs mt-0.5">Initializing execution chains...</p>
              </div>
            </motion.div>
          )}

          {!loading && (!messageLogs || messageLogs.length === 0) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-full gap-2 text-slate-600 min-h-50"
            >
              <Cpu size={28} className="opacity-40" />
              <p className="text-xs font-medium">Awaiting state machine instantiation...</p>
            </motion.div>
          )}

          {messageLogs && messageLogs.map((log, index) => {
            let textAccent = 'text-sky-400';
            let bgAccent = 'bg-sky-500/5 border-sky-500/20';
            if (log.startsWith('QA: Compilation failure')) { textAccent = 'text-rose-400'; bgAccent = 'bg-rose-500/5 border-rose-500/20'; }
            else if (log.startsWith('QA:')) { textAccent = 'text-emerald-400'; bgAccent = 'bg-emerald-500/5 border-emerald-500/20'; }
            else if (log.startsWith('Developer:')) { textAccent = 'text-amber-400'; bgAccent = 'bg-amber-500/5 border-amber-500/20'; }
            else if (log.startsWith('PM:')) { textAccent = 'text-purple-400'; bgAccent = 'bg-purple-500/5 border-purple-500/20'; }

            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`border rounded-xl p-4 shadow-sm ${bgAccent}`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className={`text-xs font-bold uppercase tracking-wider ${textAccent}`}>
                    {log.split(':')[0]} Node
                  </span>
                  <span className="text-slate-600 text-[10px] font-bold">Step {index + 1}</span>
                </div>
                <p className="text-slate-300 text-xs font-mono leading-relaxed mt-2">
                  {log.substring(log.indexOf(':') + 1).trim()}
                </p>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};