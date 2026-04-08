import React from 'react';

interface ConsensusHealthCardProps {
  validators: number;
  latency: string;
  throughput: string;
}

export const ConsensusHealthCard: React.FC<ConsensusHealthCardProps> = ({ validators, latency, throughput }) => {
  return (
    <div className="bg-surface-lowest border border-border-ghost rounded-xl p-5 my-6 ambient-shadow">
      <div className="flex justify-between items-center mb-5">
        <h4 className="font-headline font-bold text-base text-ink">Consensus Health</h4>
        <div className="px-2 py-0.5 bg-green-500/10 text-green-600 dark:text-green-400 text-[10px] font-bold rounded-full uppercase tracking-widest">
          Validated
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-3">
        <div className="p-3 bg-surface border border-border-ghost rounded-lg">
          <p className="text-ink-muted text-[10px] uppercase font-bold mb-1">Validators</p>
          <p className="font-headline font-bold text-lg text-rubix-yellow-dark dark:text-rubix-yellow">{validators}</p>
        </div>
        <div className="p-3 bg-surface border border-border-ghost rounded-lg">
          <p className="text-ink-muted text-[10px] uppercase font-bold mb-1">Latency</p>
          <p className="font-headline font-bold text-lg text-rubix-yellow-dark dark:text-rubix-yellow">{latency}</p>
        </div>
        <div className="p-3 bg-surface border border-border-ghost rounded-lg">
          <p className="text-ink-muted text-[10px] uppercase font-bold mb-1">Throughput</p>
          <p className="font-headline font-bold text-lg text-rubix-yellow-dark dark:text-rubix-yellow">{throughput}</p>
        </div>
      </div>
    </div>
  );
};
