import { BarChart3, Check, Copy, User } from 'lucide-react';
import type { Message } from '../../types/chat';

interface MessageBubbleProps {
  message: Message;
  copied: boolean;
  onCopy: (id: string, content: string) => void;
}

function renderPlainMarkdown(content: string) {
  return content.split('\n').map((line, index) => {
    if (!line.trim()) {
      return <div key={index} className="h-2" />;
    }

    if (line.startsWith('### ')) {
      return (
        <h3 key={index} className="mt-3 font-semibold text-white">
          {line.replace('### ', '')}
        </h3>
      );
    }

    if (line.startsWith('## ')) {
      return (
        <h2 key={index} className="mt-4 text-base font-bold text-white">
          {line.replace('## ', '')}
        </h2>
      );
    }

    if (line.startsWith('- ')) {
      return (
        <li key={index} className="ml-4 list-disc text-white/80">
          {line.replace('- ', '')}
        </li>
      );
    }

    return (
      <p key={index} className="text-white/80">
        {line.replace(/\*\*/g, '')}
      </p>
    );
  });
}

export default function MessageBubble({
  message,
  copied,
  onCopy,
}: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-[#1a2a4e] to-[#0d1628]">
          <BarChart3 size={14} className="text-red-400" />
        </div>
      )}

      <div className={`max-w-[85%] ${isUser ? 'order-first' : ''}`}>
        {isUser ? (
          <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#1e2d4e] to-[#162038] px-4 py-3 text-sm leading-relaxed text-white/90">
            {message.content}
          </div>
        ) : (
          <div className="relative px-5 py-4 glass group rounded-2xl">
            <div className="space-y-1 text-sm leading-relaxed">
              {renderPlainMarkdown(message.content)}
            </div>

            {message.citations && message.citations.length > 0 && (
              <div className="pt-3 mt-4 space-y-2 border-t border-white/10">
                <div className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/30">
                  Sumber
                </div>

                {message.citations.map((citation, index) => (
                  <div
                    key={`${citation.title}-${index}`}
                    className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-3 text-xs"
                  >
                    <div className="font-medium text-white/75">
                      [{index + 1}] {citation.title}
                      {citation.page ? ` — Hal. ${citation.page}` : ''}
                    </div>

                    {citation.institution && (
                      <div className="mt-1 text-[11px] text-cyan-300/60">
                        {citation.institution}
                      </div>
                    )}

                    {/* {citation.snippet && (
                    <p className="mt-2 leading-relaxed text-white/45">
                     {citation.snippet}
                    </p>
                    )} */}
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => onCopy(message.id, message.content)}
              className="absolute flex items-center justify-center w-6 h-6 transition rounded-lg opacity-0 right-3 top-3 bg-white/5 hover:bg-white/10 group-hover:opacity-100"
            >
              {copied ? (
                <Check size={11} className="text-emerald-400" />
              ) : (
                <Copy size={11} className="text-white/40" />
              )}
            </button>
          </div>
        )}

        <div className="mt-1.5 px-1 text-[10px] text-white/25">
          {message.timestamp.toLocaleTimeString('id-ID', {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </div>
      </div>

      {isUser && (
        <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-[#1e2d4e] to-[#162038]">
          <User size={14} className="text-white/60" />
        </div>
      )}
    </div>
  );
}