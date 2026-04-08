import React from 'react';
import { Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface WelcomeSectionProps {
  onAction: (action: string) => void;
}

export const WelcomeSection: React.FC<WelcomeSectionProps> = ({ onAction }) => {
  const suggestions = [
    {
      title: "How does Rubix handle transactions?",
      description: "Explore the working of rubix with zero gas fees",
      action: "How does Rubix handle transactions?"
    },
    {
      title: "Whats the maximum mintable RBT amount?",
      description: "Explore the tokenomics and the token supply",
      action: "Whats the maximum mintable RBT amount?"
    }
  ];

  return (
    <section className="flex flex-col items-center text-center py-12">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-14 h-14 bg-rubix-yellow rounded-2xl flex items-center justify-center mb-6 shadow-sm"
      >
        <Sparkles className="text-rubix-yellow-dark" size={24} fill="currentColor" />
      </motion.div>
      
      <motion.h2 
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="font-headline text-2xl font-semibold text-ink mb-2"
      >
        How can Rubix help you today?
      </motion.h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-10 w-full">
        {suggestions.map((item, idx) => (
          <motion.button
            key={idx}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 + idx * 0.1 }}
            onClick={() => onAction(item.action)}
            className="p-4 bg-surface-lowest border border-border-ghost rounded-xl text-left hover:bg-surface-high transition-colors group flex flex-col gap-1 ambient-shadow"
          >
            <span className="font-sans font-semibold text-sm text-ink">{item.title}</span>
            <span className="text-ink-muted text-xs">{item.description}</span>
          </motion.button>
        ))}
      </div>
    </section>
  );
};
