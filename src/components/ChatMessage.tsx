import React, { useState } from 'react';
import { Box, Copy, RefreshCw, ThumbsDown, ChevronDown, ChevronUp, Check } from 'lucide-react';
import { motion } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Source } from '../App';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: Source[];
}

interface ChatMessageProps {
  message: Message;
}

const MarkdownContent: React.FC<{ content: string }> = ({ content }) => (
  <ReactMarkdown
    remarkPlugins={[remarkGfm]}
    components={{
      p({ children }) {
        return <p className="mb-3 last:mb-0 leading-7 text-sm">{children}</p>;
      },
      strong({ children }) {
        return (
          <strong className="font-semibold" style={{ color: 'rgb(3, 53, 0)' }}>
            {children}
          </strong>
        );
      },
      h1({ children }) {
        return <h1 className="text-base font-bold mb-3 mt-4 first:mt-0" style={{ color: 'rgb(3, 53, 0)' }}>{children}</h1>;
      },
      h2({ children }) {
        return <h2 className="text-sm font-bold mb-2 mt-4 first:mt-0 uppercase tracking-wide opacity-70">{children}</h2>;
      },
      h3({ children }) {
        return <h3 className="text-sm font-semibold mb-2 mt-3 first:mt-0">{children}</h3>;
      },
      ul({ children }) {
        return <ul className="mb-3 last:mb-0 space-y-1.5 pl-1">{children}</ul>;
      },
      ol({ children }) {
        return <ol className="mb-3 last:mb-0 space-y-1.5 pl-4 list-decimal">{children}</ol>;
      },
      li({ children }) {
        return (
          <li className="flex gap-2.5 text-sm leading-6">
            <span className="mt-2 w-1 h-1 rounded-full flex-shrink-0" style={{ backgroundColor: 'rgb(3, 53, 0)', minWidth: '4px' }} />
            <span>{children}</span>
          </li>
        );
      },
      code({ children, className }) {
        const isBlock = className?.includes('language-');
        if (isBlock) {
          return (
            <code className="block bg-black/5 dark:bg-white/5 rounded-lg px-4 py-3 text-xs font-mono overflow-x-auto my-3 border border-border-ghost">
              {children}
            </code>
          );
        }
        return (
          <code className="px-1.5 py-0.5 rounded text-xs font-mono bg-black/8 dark:bg-white/8 border border-border-ghost">
            {children}
          </code>
        );
      },
      pre({ children }) {
        return <pre className="my-3 overflow-x-auto">{children}</pre>;
      },
      blockquote({ children }) {
        return (
          <blockquote className="border-l-2 pl-4 my-3 italic opacity-70" style={{ borderColor: 'rgb(3, 53, 0)' }}>
            {children}
          </blockquote>
        );
      },
      hr() {
        return <hr className="my-4 border-border-ghost" />;
      },
      a({ href, children }) {
        return (
          <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:opacity-70 transition-opacity" style={{ color: 'rgb(3, 53, 0)' }}>
            {children}
          </a>
        );
      },
    }}
  >
    {content}
  </ReactMarkdown>
);

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ y: 10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`flex ${isUser ? 'flex-col items-end' : 'gap-4 md:gap-6 group'}`}
    >
      {!isUser && (
        <div className="flex-shrink-0 mt-1">
          <div className="w-8 h-8 rounded-lg bg-rubix-yellow flex items-center justify-center shadow-sm">
            <Box size={18} className="text-rubix-yellow-dark" fill="currentColor" />
          </div>
        </div>
      )}

      <div className={`flex-1 space-y-2 max-w-full overflow-hidden ${isUser ? 'max-w-[85%]' : ''}`}>
        <div
          className={`
            px-5 py-4 font-sans
            ${isUser
              ? 'bg-surface-high rounded-2xl text-sm text-ink'
              : 'ai-message-bubble border border-rubix-yellow/20 rounded-2xl text-ink'
            }
          `}
          style={!isUser ? { backgroundColor: 'rgba(254, 226, 20, 0.08)' } : {}}
        >
          {isUser
            ? <p className="text-sm leading-6">{message.content}</p>
            : <MarkdownContent content={message.content} />
          }
        </div>

        {!isUser && message.sources && message.sources.length > 0 && (
          <div className="border border-border-ghost rounded-xl overflow-hidden text-xs font-sans">
            <button
              onClick={() => setSourcesOpen(o => !o)}
              className="w-full flex items-center justify-between px-4 py-2.5 text-ink-muted hover:bg-surface-high transition-colors"
            >
              <span className="font-medium">Sources ({message.sources.length})</span>
              {sourcesOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>

            {sourcesOpen && (
              <div className="divide-y divide-border-ghost">
                {message.sources.map((src, i) => {
                  // strip "Section: ... Content Type: ... " prefix noise
                  const cleanSnippet = src.snippet
                    .replace(/^Section:.*?Content Type:.*?(?=[A-Z])/s, '')
                    .trim();
                  return (
                    <div key={i} className="px-4 py-3 bg-surface-lowest">
                      <div className="flex items-start mb-1.5">
                        <span className="text-ink font-semibold leading-tight">{src.title}</span>
                      </div>
                      <p className="text-ink/60 leading-relaxed line-clamp-3 text-[11px]">{cleanSnippet}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {!isUser && (
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity pl-2">
            <button
              onClick={handleCopy}
              className="p-1.5 text-ink-muted hover:bg-surface-high rounded-md transition-colors"
              title="Copy"
            >
              {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} />}
            </button>
            <button className="p-1.5 text-ink-muted hover:bg-surface-high rounded-md transition-colors" title="Regenerate">
              <RefreshCw size={16} />
            </button>
            <button className="p-1.5 text-ink-muted hover:bg-surface-high rounded-md transition-colors" title="Bad response">
              <ThumbsDown size={16} />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
};
