import { useEffect, useRef, useState } from 'react';
import { BarChart3, Menu, Sparkles } from 'lucide-react';
import ChatInput from '../components/chatbot/ChatInput';
import ChatSidebar from '../components/chatbot/ChatSidebar';
import ChatWelcome from '../components/chatbot/ChatWelcome';
import MessageBubble from '../components/chatbot/MessageBubble';
import { initialChatHistory } from '../lib/chatData';
import { sendChatMessage } from '../lib/api';
import type { ChatHistoryItem, Message } from '../types/chat';

function createId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [chatHistory, setChatHistory] = useState<ChatHistoryItem[]>(initialChatHistory);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const registerChatHistory = (question: string) => {
    if (activeChatId) return activeChatId;

    const newChat: ChatHistoryItem = {
      id: createId(),
      title: question.length > 42 ? `${question.slice(0, 42)}...` : question,
      preview: question,
      timestamp: new Date()
    };

    setChatHistory((prev) => [newChat, ...prev]);
    setActiveChatId(newChat.id);
    return newChat.id;
  };

  const handleSend = async (overrideText?: string) => {
    const question = (overrideText ?? input).trim();
    if (!question || isLoading) return;

    const userMessage: Message = {
      id: createId(),
      role: 'user',
      content: question,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    registerChatHistory(question);

    try {
      const result = await sendChatMessage(question);
      const assistantMessage: Message = {
        id: createId(),
        role: 'assistant',
        content: result.answer,
        citations: result.citations,
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      const errorMessage: Message = {
        id: createId(),
        role: 'assistant',
        content:
          'Backend RAG belum terhubung. UI sudah siap, tetapi endpoint `POST /api/chat` belum tersedia. Setelah backend FastAPI dibuat, jawaban akan berasal dari pipeline RAG dan sumber dokumen kebijakan.',
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewChat = () => {
    setMessages([]);
    setActiveChatId(null);
    setInput('');
    inputRef.current?.focus();
  };

  const handleCopy = async (id: string, content: string) => {
    await navigator.clipboard.writeText(content);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1600);
  };

  return (
    <div className="flex h-screen overflow-hidden bg-policy-background">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute right-1/3 top-0 h-[400px] w-[400px] rounded-full bg-policy-maroon/10 blur-[120px]" />
        <div className="absolute bottom-1/3 left-1/4 h-[300px] w-[300px] rounded-full bg-policy-cyan/5 blur-[100px]" />
      </div>

      {sidebarOpen && (
        <ChatSidebar
          history={chatHistory}
          activeChatId={activeChatId}
          onNewChat={handleNewChat}
          onSelectChat={setActiveChatId}
          onClose={() => setSidebarOpen(false)}
        />
      )}

      <div className="relative z-10 flex min-w-0 flex-1 flex-col">
        <div className="glass-strong flex items-center gap-3 border-b border-white/[0.06] px-4 py-3">
          {!sidebarOpen && (
            <button onClick={() => setSidebarOpen(true)} className="glass flex h-8 w-8 items-center justify-center rounded-lg text-white/40 transition hover:text-white">
              <Menu size={15} />
            </button>
          )}
          <div className="flex items-center gap-2">
            <Sparkles size={14} className="text-policy-cyan" />
            <span className="text-sm font-medium text-white/70">NusaPolicy AI</span>
          </div>
          <span className="glass ml-auto rounded-full border border-policy-cyan/15 px-2 py-0.5 text-[10px] text-cyan-300/70">RAG Powered</span>
        </div>

        <div className="flex-1 overflow-y-auto">
          {messages.length === 0 ? (
            <ChatWelcome onSuggestionClick={handleSend} />
          ) : (
            <div className="mx-auto max-w-3xl space-y-6 px-4 py-6">
              {messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  message={message}
                  copied={copiedId === message.id}
                  onCopy={handleCopy}
                />
              ))}

              {isLoading && (
                <div className="flex justify-start gap-3">
                  <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-[#1a2a4e] to-[#0d1628]">
                    <BarChart3 size={14} className="text-red-400" />
                  </div>
                  <div className="glass rounded-2xl px-5 py-4 text-sm text-white/50">Menganalisis dokumen kebijakan...</div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        <ChatInput input={input} isLoading={isLoading} inputRef={inputRef} onInputChange={setInput} onSend={() => handleSend()} />
      </div>
    </div>
  );
}
