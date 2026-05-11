import { BarChart3 } from 'lucide-react';
import { suggestionPrompts } from '../../lib/chatData';

interface ChatWelcomeProps {
  onSuggestionClick: (query: string) => void;
}

export default function ChatWelcome({ onSuggestionClick }: ChatWelcomeProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center px-6 py-12">
      <div className="max-w-xl text-center">
        <h1 className="mb-3 text-2xl font-bold text-white">Selamat datang di NusaPolicy AI</h1>


        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {suggestionPrompts.map((suggestion) => (
            <button
              key={suggestion.label}
              onClick={() => onSuggestionClick(suggestion.query)}
              className="glass group flex items-start gap-3 rounded-xl p-4 text-left transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-white/5 transition group-hover:bg-white/10">
                <suggestion.icon size={15} className="text-policy-cyan" />
              </div>
              <span className="text-xs font-medium leading-relaxed text-white/70 transition group-hover:text-white/90">{suggestion.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
