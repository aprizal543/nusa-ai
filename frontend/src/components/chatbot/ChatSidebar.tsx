import { BarChart3, ChevronLeft, LogOut, MessageSquare, Plus, Settings } from 'lucide-react';

import type { ChatHistoryItem } from '../../types/chat';

interface ChatSidebarProps {
  history: ChatHistoryItem[];
  activeChatId: string | null;
  onNewChat: () => void;
  onSelectChat: (id: string) => void;
  onClose: () => void;
}

export default function ChatSidebar({ history, activeChatId, onNewChat, onSelectChat, onClose }: ChatSidebarProps) {
  return (
    <aside className="z-20 flex h-screen w-72 flex-shrink-0 flex-col border-r border-white/[0.06] bg-[#080d1a]/95 backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-4">
        <div className="flex items-center gap-2.5">
          <div className="relative flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-policy-maroon2 to-policy-maroon">
            <BarChart3 size={16} className="text-white" />
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-policy-cyan" />
          </div>
          <div>
            <div className="text-xs font-semibold leading-none text-white">NusaPolicy</div>
            <div className="text-gradient-gold text-[10px] font-medium">AI</div>
          </div>
        </div>
        <button onClick={onClose} className="flex items-center justify-center transition rounded-lg glass h-7 w-7 text-white/40 hover:text-white">
          <ChevronLeft size={14} />
        </button>
      </div>

      <div className="p-3">
        <button onClick={onNewChat} className="glass flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white">
          <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-policy-maroon/45">
            <Plus size={13} className="text-red-200" />
          </span>
          Obrolan Baru
        </button>
      </div>

      <div className="flex-1 px-3 py-1 space-y-1 overflow-y-auto">
        <div className="px-2 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-white/30">Riwayat Chat</div>
        {history.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelectChat(item.id)}
            className={`w-full rounded-xl px-3 py-2.5 text-left transition ${activeChatId === item.id ? 'border border-white/10 bg-white/[0.08]' : 'hover:bg-white/5'}`}
          >
            <div className="flex items-start gap-2">
              <MessageSquare size={13} className="mt-0.5 flex-shrink-0 text-white/30" />
              <div className="min-w-0">
                <div className="text-xs font-medium truncate text-white/80">{item.title}</div>
                <div className="mt-0.5 truncate text-[10px] text-white/30">{item.preview}</div>
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="space-y-1 border-t border-white/[0.06] p-3">
        <button className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs text-white/50 transition hover:bg-white/5 hover:text-white/80">
          <Settings size={14} /> Settings
        </button>
        <button
            onClick={() => {
             window.location.href = '/';
            }}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-red-500/10 text-white/50 hover:text-red-300 text-xs transition-colors"
          >
            <LogOut size={14} />
            Keluar
          </button>
        <div className="flex items-center gap-2 px-3 py-2">
        </div>
      </div>
    </aside>
  );
}
