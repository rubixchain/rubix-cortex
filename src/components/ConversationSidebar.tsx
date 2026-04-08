import React from 'react';
import { Plus, Trash2, MessageSquare, Search, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import rubixIcon from '../public/rubix-icon.png';
import type { Conversation } from '../App';

interface ConversationSidebarProps {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onNewChat: () => void;
  isDark: boolean;
  toggleTheme: () => void;
}

export const ConversationSidebar: React.FC<ConversationSidebarProps> = ({
  conversations,
  activeId,
  onSelect,
  onDelete,
  onNewChat,
  isDark,
  toggleTheme,
}) => {
  const [search, setSearch] = React.useState('');
  const [deletingId, setDeletingId] = React.useState<string | null>(null);

  const filtered = conversations.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setDeletingId(id);
    setTimeout(() => {
      onDelete(id);
      setDeletingId(null);
    }, 300);
  };

  return (
    <aside className="fixed top-0 left-0 h-full w-64 flex flex-col z-40 border-r border-border-ghost" style={{ backgroundColor: 'var(--color-surface, #f9f9f7)' }}>

      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 h-16 border-b border-border-ghost shrink-0">
        <img src={rubixIcon} alt="Rubix" className="h-7 w-7" />
        <span style={{
          fontFamily: 'Archivo, Inter, system-ui, sans-serif',
          fontSize: '18px',
          fontWeight: 700,
          color: 'rgb(3, 53, 0)',
          letterSpacing: '-0.3px',
        }}>
          Rubix
        </span>
      </div>

      {/* New Chat */}
      <div className="px-3 pt-3 pb-2 shrink-0">
        <button
          onClick={onNewChat}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg border border-border-ghost hover:bg-surface-high transition-all text-ink-muted text-sm font-medium active:scale-98"
        >
          <Plus size={15} />
          New chat
        </button>
      </div>

      {/* Search */}
      <div className="px-3 pb-3 shrink-0">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border-ghost bg-surface-high/50 focus-within:border-border-ghost/80 transition-colors">
          <Search size={12} className="text-ink-muted/50 shrink-0" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search chats"
            className="flex-1 bg-transparent text-xs text-ink placeholder:text-ink-muted/40 outline-none border-none"
          />
        </div>
      </div>

      {/* Chat list */}
      <div
        className="flex-1 overflow-y-auto px-2 pb-2"
        style={{ backgroundColor: 'rgba(0,0,0,0.025)' }}
      >
        {filtered.length > 0 && (
          <p className="px-2 pt-2 pb-1.5 text-[9px] uppercase tracking-widest font-bold text-ink-muted/40 select-none">
            Recents
          </p>
        )}

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-32 text-ink-muted/30 text-xs gap-2">
            <MessageSquare size={18} />
            <span>No conversations yet</span>
          </div>
        ) : (
          <AnimatePresence>
            {filtered.map((conv, idx) => {
              const isActive = activeId === conv.id;
              const isDeleting = deletingId === conv.id;
              return (
                <motion.div
                  key={conv.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: isDeleting ? 0 : 1, x: 0, scale: isDeleting ? 0.95 : 1 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ delay: idx * 0.02, duration: 0.2 }}
                  onClick={() => onSelect(conv.id)}
                  className={`group relative flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer mb-1 transition-all select-none ${
                    isActive
                      ? 'text-ink shadow-sm'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                  style={isActive ? {
                    backgroundColor: 'rgba(255,255,255,0.85)',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
                    borderLeft: '2px solid rgb(3, 53, 0)',
                  } : {
                    backgroundColor: 'rgba(0,0,0,0.04)',
                    borderLeft: '2px solid transparent',
                  }}
                >
                  <MessageSquare size={13} className={`shrink-0 ${isActive ? 'opacity-70' : 'opacity-40'}`} style={isActive ? { color: 'rgb(3, 53, 0)' } : {}} />
                  <span className="flex-1 text-xs truncate font-medium">{conv.title}</span>

                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={e => handleDelete(e, conv.id)}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded-md transition-all shrink-0 hover:bg-red-100 hover:text-red-500 text-ink-muted/50"
                    title="Delete"
                  >
                    <Trash2 size={11} />
                  </motion.button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}
      </div>

      {/* Bottom — theme toggle */}
      <div className="px-3 py-3 border-t border-border-ghost shrink-0">
        <button
          onClick={toggleTheme}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-surface-high transition-all text-ink-muted text-xs font-medium"
        >
          {isDark
            ? <><Sun size={15} /><span>Light mode</span></>
            : <><Moon size={15} /><span>Dark mode</span></>
          }
        </button>
      </div>
    </aside>
  );
};
