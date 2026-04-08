import React, { useRef, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSend, disabled }) => {
  const [message, setMessage] = React.useState('');
  const [focused, setFocused] = React.useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (message.trim() && !disabled) {
      onSend(message);
      setMessage('');
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [message]);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-surface via-surface to-transparent pt-10 pb-8 z-50 px-4">
      <div className="max-w-3xl mx-auto">
        <div
          className="bg-surface-lowest rounded-2xl ambient-shadow overflow-hidden transition-all duration-200"
          style={{
            border: focused
              ? '1.5px solid rgb(3, 53, 0)'
              : '1.5px solid var(--color-border-ghost, rgba(0,0,0,0.08))',
            boxShadow: focused
              ? '0 0 0 3px rgba(3, 53, 0, 0.08), 0 2px 12px rgba(3,53,0,0.06)'
              : undefined,
          }}
        >
          <div className="flex items-center gap-2 px-4 py-2">
            <div className="flex-1">
              <textarea
                ref={textareaRef}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                className="w-full bg-transparent border-none focus:ring-0 text-sm font-sans resize-none py-2 max-h-32 placeholder:text-ink-muted/60 text-ink outline-none leading-tight align-middle"
                style={{ verticalAlign: 'middle' }}
                placeholder="Message Rubix..."
                rows={1}
              />
            </div>

            <div className="shrink-0">
              <button
                onClick={handleSend}
                disabled={!message.trim() || disabled}
                className="p-1.5 rounded-lg shadow-sm active:scale-95 transition-all disabled:opacity-30"
                style={{ backgroundColor: 'rgb(3, 53, 0)', color: '#fff' }}
              >
                <ArrowUp size={16} strokeWidth={3} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
