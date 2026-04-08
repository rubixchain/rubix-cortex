import React from 'react';
import { Settings } from 'lucide-react';
import rubixIcon from '../public/rubix-icon.png';

interface HeaderProps {
  isDark: boolean;
  toggleTheme: () => void;
  onNewChat: () => void;
  onToggleHistory: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isDark, toggleTheme, onNewChat, onToggleHistory }) => {
  return (
    <header className="fixed top-0 w-full z-50 glass flex justify-between items-center px-6 h-16 border-b border-border-ghost">
      <div className="flex items-center gap-4">
        <img src={rubixIcon} alt="Rubix" className="h-8 w-8" />
        <span style={{ fontFamily: 'Archivo, Inter, system-ui, sans-serif', fontFeatureSettings: 'normal', fontSize: '28px', fontVariationSettings: 'normal', fontWeight: 600, height: '19px', color: 'rgb(3, 53, 0)', display: 'inline-flex', alignItems: 'center', lineHeight: '0.95' }}>Rubix</span>
      </div>
      
      <div className="flex items-center gap-2">
        <button className="p-2 rounded-lg hover:bg-surface-high text-ink-muted" title="Settings">
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
};
