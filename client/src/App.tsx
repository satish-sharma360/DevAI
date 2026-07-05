import { useState } from 'react';
import axios from 'axios';
// import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { PipelineInput } from './components/PipelineInput';
import { TraceStream } from './components/TraceStream';
import { CodeViewer } from './components/CodeViewer';

interface PipelineData {
  architectureBlueprint: string;
  finalCode: string;
  isVerified: boolean;
  totalLoops: number;
  compilationReport: string;
  messageLogs: string[];
}

export default function App() {
  const [prompt, setPrompt] = useState("Create an Express authentication middleware that validates JWT tokens and appends custom roles.");
  const [loading, setLoading] = useState(false);
  const [pipelineResult, setPipelineResult] = useState<PipelineData | null>(null);

  const executePipeline = async () => {
    setLoading(true);
    setPipelineResult(null);

    try {
      // Pulling from Vite .env environment config setup securely!
      const API_URL = import.meta.env.VITE_API_URL
      console.log(API_URL)
      const response = await axios.post(`${API_URL}/api/pipeline/execute`, { prompt });
      const resData = response.data;

      if (resData.success) {
        setPipelineResult({
          architectureBlueprint: resData.architectureBlueprint,
          finalCode: resData.finalCode,
          isVerified: resData.isVerified,
          totalLoops: resData.totalLoops,
          compilationReport: resData.compilationReport,
          messageLogs: resData.messageLogs
        });
      }
    } catch (error) {
      console.error("Pipeline connectivity error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative h-screen w-screen text-slate-100 flex flex-col overflow-hidden bg-slate-950 select-none">
      
      {/* Background Micro Tech Mesh Pattern Mesh Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-size-[3rem_3rem] pointer-events-none z-0" />
      
      {/* Static Header Panel Area */}
      <header className="border-b border-slate-800/50 px-8 py-4 flex justify-between items-center shrink-0 z-10 bg-slate-950/60 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="bg-linear-to-br from-sky-500 to-blue-600 p-2 rounded-xl flex items-center justify-center">
            <Cpu size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-md font-bold tracking-tight text-white">
              DevAI <span className="text-sky-400 font-medium">Autonomous Workspace</span>
            </h1>
          </div>
        </div>
        
        <div className="flex items-center gap-2 bg-slate-900/60 border border-slate-800 px-4 py-1 rounded-full text-[11px] font-semibold text-emerald-400">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
          </span>
          API Cluster Live
        </div>
      </header>

      {/* FIXED SCROLL WORKSPACE: Main content area occupies exactly remaining height, splitting scroll areas */}
      <main className="grow grid grid-cols-1 lg:grid-cols-[1.1fr_1.4fr] gap-6 p-6 overflow-hidden min-h-0 relative z-10">
        
        {/* Left Hand Column: Control Panels (scrolls independently) */}
        <div className="flex flex-col gap-6 h-full overflow-hidden min-h-0">
          <div className="shrink-0">
            <PipelineInput prompt={prompt} setPrompt={setPrompt} loading={loading} onExecute={executePipeline} />
          </div>
          <div className="grow min-h-0">
            <TraceStream loading={loading} messageLogs={pipelineResult?.messageLogs} />
          </div>
        </div>

        {/* Right Hand Column: Code Output Sandboxes (scrolls independently) */}
        <div className="h-full overflow-hidden min-h-0">
          <CodeViewer 
            finalCode={pipelineResult?.finalCode || ""} 
            architectureBlueprint={pipelineResult?.architectureBlueprint || ""} 
            isVerified={pipelineResult?.isVerified || false} 
            totalLoops={pipelineResult?.totalLoops || 0} 
          />
        </div>

      </main>
    </div>
  );
}