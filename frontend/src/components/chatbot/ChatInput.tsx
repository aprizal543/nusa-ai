import { Send } from 'lucide-react';
import { KeyboardEvent, RefObject } from 'react';

interface ChatInputProps {
  input: string;
  isLoading: boolean;
  inputRef: RefObject<HTMLTextAreaElement>;
  onInputChange: (value: string) => void;
  onSend: () => void;
}

export default function ChatInput({
  input,
  isLoading,
  inputRef,
  onInputChange,
  onSend,
}: ChatInputProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      onSend();
    }
  };

  return (
    <div className="px-4 py-4 bg-transparent">
      <div className="mx-auto max-w-3xl">
        <div className="glass-strong flex items-end gap-3 rounded-2xl border border-white/10 px-4 py-3 transition focus-within:border-policy-cyan/30 hover:border-white/[0.15]">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(event) => onInputChange(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Tanyakan tentang APBN, regulasi, kebijakan publik, atau undang-undang Indonesia..."
            rows={1}
            className="min-h-[40px] max-h-40 flex-1 resize-none overflow-y-auto bg-transparent py-2 text-sm leading-relaxed text-white/90 outline-none placeholder:text-white/25"
          />

          <button
            onClick={onSend}
            disabled={!input.trim() || isLoading}
            className="mb-1 flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-policy-maroon to-policy-maroon2 px-5 py-2.5 text-xs font-semibold text-white shadow-redGlow transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-30 disabled:shadow-none"
          >
            <Send size={14} />
            Kirim
          </button>
        </div>

        <p className="mt-3 text-center text-[10px] text-white/20">
          NusaPolicy AI dapat membuat kesalahan. Verifikasi informasi penting dari sumber resmi.
        </p>
      </div>
    </div>
  );
}