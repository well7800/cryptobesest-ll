
import React, { useEffect, useRef } from 'react';

interface MiningConsoleProps {
  logs: string[];
}

const MiningConsole: React.FC<MiningConsoleProps> = ({ logs }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="bg-black border border-zinc-800 rounded-xl overflow-hidden flex flex-col h-full">
      <div className="bg-zinc-900 px-4 py-2 border-b border-zinc-800 flex items-center justify-between">
        <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Miner Output</span>
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/40"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/40"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/40"></div>
        </div>
      </div>
      <div 
        ref={scrollRef}
        className="p-4 font-mono text-sm overflow-y-auto h-[300px] md:h-full bg-black/80 space-y-1"
      >
        {logs.map((log, i) => {
          const isShare = log.includes('ACCEPTED');
          const isError = log.includes('ERROR');
          const isInfo = log.includes('INFO');
          
          let color = 'text-zinc-400';
          if (isShare) color = 'text-green-400 font-bold';
          if (isError) color = 'text-red-400';
          if (isInfo) color = 'text-blue-400';

          return (
            <div key={i} className={`${color} leading-relaxed break-all`}>
              <span className="text-zinc-600 mr-2">[{new Date().toLocaleTimeString()}]</span>
              {log}
            </div>
          );
        })}
        {logs.length === 0 && (
          <div className="text-zinc-700 italic">Aguardando início da mineração...</div>
        )}
      </div>
    </div>
  );
};

export default MiningConsole;
