import React from 'react';
import { Copy } from 'lucide-react';

interface CodeSnippetProps {
  filename: string;
  code: string;
}

export const CodeSnippet: React.FC<CodeSnippetProps> = ({ filename, code }) => {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(code);
  };

  return (
    <div className="bg-[#1e1e1e] rounded-lg overflow-hidden font-mono text-xs leading-relaxed my-4 border-l-4 border-rubix-yellow">
      <div className="flex items-center justify-between px-4 py-1.5 bg-white/5 border-b border-white/10">
        <span className="text-white/40 text-[10px]">{filename}</span>
        <button 
          onClick={copyToClipboard}
          className="text-white/40 hover:text-white/80 transition-colors"
        >
          <Copy size={14} />
        </button>
      </div>
      <div className="p-4 text-rubix-yellow/90">
        <pre className="overflow-x-auto">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
};
