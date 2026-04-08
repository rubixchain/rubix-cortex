import { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { WelcomeSection } from './components/WelcomeSection';
import { ChatMessage } from './components/ChatMessage';
import { ChatInput } from './components/ChatInput';
import { ConversationSidebar } from './components/ConversationSidebar';

const API_BASE = import.meta.env.PROD
  ? '/api/v1'
  : 'http://172.237.157.11:8000/api/v1';

export interface Source {
  source_id: string;
  source_type: string;
  title: string;
  url: string | null;
  snippet: string;
  score: number;
}

export interface Conversation {
  id: string;
  title: string;
  created_at: string;
  updated_at: string;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: Source[];
}

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDark]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Load conversation list on mount
  useEffect(() => {
    fetchConversations();
  }, []);

  const fetchConversations = async () => {
    try {
      const res = await fetch(`${API_BASE}/conversations`);
      if (res.ok) {
        const data = await res.json();
        setConversations(data);
      }
    } catch {}
  };

  const handleSend = async (text: string) => {
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
    };
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 120_000);

    try {
      const body: Record<string, string> = { message: text };
      if (conversationId) body.conversation_id = conversationId;

      const res = await fetch(`${API_BASE}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal,
      });

      const json = await res.json();
      if (!res.ok) throw new Error(json.error || `Server error ${res.status}`);

      if (!conversationId && json.conversation_id) {
        setConversationId(json.conversation_id);
        fetchConversations();
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: json.answer,
        sources: json.sources,
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (e: any) {
      const errMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: e.name === 'AbortError'
          ? 'The request timed out. Please try again.'
          : `Something went wrong: ${e.message}`,
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      clearTimeout(timeout);
      setIsLoading(false);
    }
  };

  const handleNewChat = () => {
    setMessages([]);
    setConversationId(null);
  };

  const handleLoadConversation = async (id: string) => {
    try {
      const res = await fetch(`${API_BASE}/conversations/${id}`);
      if (!res.ok) return;
      const data = await res.json();
      const mapped: Message[] = data.messages.map((m: any) => ({
        id: m.id,
        role: m.role,
        content: m.content,
      }));
      setMessages(mapped);
      setConversationId(id);
    } catch {}
  };

  const handleDeleteConversation = async (id: string) => {
    try {
      await fetch(`${API_BASE}/conversations/${id}`, { method: 'DELETE' });
      setConversations(prev => prev.filter(c => c.id !== id));
      if (conversationId === id) handleNewChat();
    } catch {}
  };

  return (
    <div className="min-h-screen flex bg-surface">
      <ConversationSidebar
        conversations={conversations}
        activeId={conversationId}
        onSelect={handleLoadConversation}
        onDelete={handleDeleteConversation}
        onNewChat={handleNewChat}
        isDark={isDark}
        toggleTheme={() => setIsDark(!isDark)}
      />

      <main className="flex-1 flex flex-col min-h-screen pl-64">
        <Header
          isDark={isDark}
          toggleTheme={() => setIsDark(!isDark)}
          onNewChat={handleNewChat}
          onToggleHistory={() => {}}
        />

      <div className="flex-1 overflow-y-auto pt-24 pb-44 px-4">
        <div className="max-w-3xl mx-auto w-full space-y-10">
          {messages.length === 0 ? (
            <WelcomeSection onAction={handleSend} />
          ) : (
            <div className="space-y-8">
              {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} />
              ))}
              {isLoading && (
                <div className="flex gap-4 md:gap-6">
                  <div className="flex-shrink-0 mt-1">
                    <div className="w-8 h-8 rounded-lg bg-rubix-yellow flex items-center justify-center shadow-sm">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-rubix-yellow-dark">
                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                      </svg>
                    </div>
                  </div>
                  <div className="px-5 py-4 border border-rubix-yellow/20 rounded-2xl" style={{ backgroundColor: 'rgba(254, 226, 20, 0.08)' }}>
                    <div className="flex gap-1.5 items-center h-4">
                      <span className="w-1.5 h-1.5 rounded-full bg-ink-muted/50 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-ink-muted/50 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-ink-muted/50 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
          )}
        </div>
      </div>

      <ChatInput onSend={handleSend} disabled={isLoading} />
      </main>
    </div>
  );
}
