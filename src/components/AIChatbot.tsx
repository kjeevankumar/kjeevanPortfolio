import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import ReactMarkdown from 'react-markdown';
import jeevanAvatar from '@/assets/jeevan-avatar.jpg';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const CHAT_URL = SUPABASE_URL ? `${SUPABASE_URL}/functions/v1/chat` : '';

interface AIChatbotProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const QUICK_PROMPTS = ['Projects', 'Experience', 'Skills', 'Contact'];

const getPortfolioReply = (query: string): string | null => {
  const q = query.trim().toLowerCase();

  if (/^(hi|hey|hello|hlo|hola|namaste|good\s*(morning|afternoon|evening))\b/i.test(q) || /^hlo\d*$/i.test(q)) {
    return "Hi! I'm K. Jeevan Kumar's portfolio assistant. He is an **AI / ML Engineer**, **Founder of G1 Digitalizing**, and **AI Engineer Intern at TheSmartBridge**. Ask me about his **projects**, **experience**, **tech stack**, **education**, or **contact details**!";
  }
  if (q.includes('project') || q.includes('docpilot') || q.includes('voice') || q.includes('langgraph') || q.includes('chatbot') || q.includes('leak') || q.includes('ids')) {
    return "Jeevan's flagship projects include:\n- **Multi-Agent DocPilot AI** — 10-step contract intelligence pipeline (`FastAPI`, `Next.js`, `Google Gemini`, `Vectorize Hindsight`)\n- **AI Calling Sales Agent** — Real-time speech-to-speech telephony (`Gemini Live API`, `Twilio`, `WebSockets`)\n- **LangGraph Agentic AI Chatbot** — Modular multi-mode graph workflows (`LangGraph`, `Groq`, `Tavily`)\n- **Leak Guard AI** & **Intra-Vehicle Security IDS**";
  }
  if (q.includes('experience') || q.includes('intern') || q.includes('work') || q.includes('smartbridge') || q.includes('g1') || q.includes('founder') || q.includes('career')) {
    return "Jeevan is the **Founder of G1 Digitalizing** (g1digitalizing.vercel.app) and an **AI Engineer Intern at TheSmartBridge** (thesmartbridge.com). Previously he interned at **1M1B Foundation**, **CODEC Technologies**, and **AICTE Shell Edunet**, and taught C programming.";
  }
  if (q.includes('skill') || q.includes('tech') || q.includes('stack') || q.includes('python') || q.includes('tool')) {
    return "His technical stack covers **Python**, **LangGraph & LangChain**, **RAG & Google Gemini API**, **FastAPI**, **WebSockets**, **PyTorch & TensorFlow**, **Scikit-learn**, and **React / Next.js**.";
  }
  if (q.includes('edu') || q.includes('college') || q.includes('degree') || q.includes('cgpa') || q.includes('btech') || q.includes('cert')) {
    return "He holds a **B.Tech in CSE (AI & ML)** from **MRIET, Hyderabad** (`2022–2026`, **CGPA: 8.51 / 10**) along with verified certifications from **Infosys Springboard**, **IBM / Coursera**, **GeeksforGeeks**, **Microsoft**, and **Cisco**.";
  }
  if (q.includes('contact') || q.includes('email') || q.includes('hire') || q.includes('resume') || q.includes('reach')) {
    return "Reach out directly at **kjeevankumar944@gmail.com**, connect on **LinkedIn** (`linkedin.com/in/kjeevankumar944`), or use the **Resume** button in the top bar for his full PDF.";
  }
  return null;
};

const getDefaultFallback = (): string =>
  "K. Jeevan Kumar is an **AI / ML Engineer**, **Founder of G1 Digitalizing**, and **AI Engineer Intern at TheSmartBridge**. Tap one of the quick topics below—**Projects**, **Experience**, **Skills**, or **Contact**—to explore!";

const AIChatbot: React.FC<AIChatbotProps> = ({ isOpen, setIsOpen }) => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hi! Ask me about Jeevan's AI projects, experience, tech stack, or how to get in touch." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const streamChat = async (userMessages: Message[]) => {
    if (!CHAT_URL || !SUPABASE_KEY) {
      throw new Error('Remote chat env not configured');
    }

    const resp = await fetch(CHAT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${SUPABASE_KEY}`,
      },
      body: JSON.stringify({ messages: userMessages }),
    });

    if (!resp.ok || !resp.body) {
      throw new Error('Failed to connect to AI');
    }

    const reader = resp.body.getReader();
    const decoder = new TextDecoder();
    let textBuffer = '';
    let assistantContent = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      textBuffer += decoder.decode(value, { stream: true });

      let newlineIndex: number;
      while ((newlineIndex = textBuffer.indexOf('\n')) !== -1) {
        let line = textBuffer.slice(0, newlineIndex);
        textBuffer = textBuffer.slice(newlineIndex + 1);

        if (line.endsWith('\r')) line = line.slice(0, -1);
        if (line.startsWith(':') || line.trim() === '') continue;
        if (!line.startsWith('data: ')) continue;

        const jsonStr = line.slice(6).trim();
        if (jsonStr === '[DONE]') break;

        try {
          const parsed = JSON.parse(jsonStr);
          const content = parsed.choices?.[0]?.delta?.content;
          if (content) {
            assistantContent += content;
            setMessages(prev => {
              const last = prev[prev.length - 1];
              if (last?.role === 'assistant' && prev.length > 1) {
                return prev.map((m, i) =>
                  i === prev.length - 1 ? { ...m, content: assistantContent } : m
                );
              }
              return [...prev, { role: 'assistant', content: assistantContent }];
            });
          }
        } catch {
          textBuffer = line + '\n' + textBuffer;
          break;
        }
      }
    }
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = { role: 'user', content: trimmed };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');

    const directReply = getPortfolioReply(trimmed);
    if (directReply) {
      setMessages(prev => [...prev, { role: 'assistant', content: directReply }]);
      return;
    }

    setIsLoading(true);
    try {
      await streamChat(newMessages.slice(1));
    } catch {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: getDefaultFallback(),
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center ${isOpen ? 'scale-0 pointer-events-none' : 'scale-100'}`}
        aria-label="Open AI Chat"
      >
        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
        <span className="absolute -top-1 -right-1 w-3 h-3 sm:w-4 sm:h-4 bg-accent rounded-full animate-pulse" />
      </button>

      {/* Responsive Chat Window */}
      <div
        className={`fixed inset-0 sm:inset-auto sm:bottom-6 sm:right-6 z-[10000] flex flex-col w-full sm:w-[390px] sm:max-w-[calc(100vw-3rem)] h-[100dvh] sm:h-[540px] sm:max-h-[calc(100dvh-3rem)] bg-background border-0 sm:border sm:border-border sm:rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 origin-bottom-right ${
          isOpen ? 'scale-100 opacity-100 pointer-events-auto' : 'scale-95 opacity-0 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between p-3.5 sm:p-4 border-b border-border bg-gradient-to-r from-primary/10 to-accent/10">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border-2 border-primary/30 shrink-0">
              <img src={jeevanAvatar} alt="Jeevan" className="w-full h-full object-cover" />
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-sm sm:text-base text-foreground truncate">AI Assistant</h3>
              <p className="text-xs text-muted-foreground truncate">Portfolio &amp; Career Guide</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="w-9 h-9 rounded-full bg-secondary hover:bg-secondary/80 flex items-center justify-center transition-colors shrink-0"
            aria-label="Close chat"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5 text-foreground" />
          </button>
        </div>

        {/* Scrollable Messages */}
        <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto p-3.5 sm:p-4 space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-2.5 sm:gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex-shrink-0 overflow-hidden ${
                  msg.role === 'user' ? 'bg-primary flex items-center justify-center' : 'border border-primary/30'
                }`}
              >
                {msg.role === 'user' ? (
                  <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary-foreground" />
                ) : (
                  <img src={jeevanAvatar} alt="Jeevan" className="w-full h-full object-cover" />
                )}
              </div>
              <div
                className={`max-w-[82%] sm:max-w-[78%] px-3.5 py-2.5 rounded-2xl text-sm ${
                  msg.role === 'user'
                    ? 'bg-primary text-primary-foreground rounded-tr-sm'
                    : 'bg-secondary text-foreground rounded-tl-sm'
                }`}
              >
                <div className="prose prose-sm dark:prose-invert max-w-none [&>p]:m-0 [&>ul]:my-1 [&>ul]:pl-4">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              </div>
            </div>
          ))}

          {isLoading && messages[messages.length - 1]?.role === 'user' && (
            <div className="flex gap-2.5 sm:gap-3">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full overflow-hidden border border-primary/30 shrink-0">
                <img src={jeevanAvatar} alt="Jeevan" className="w-full h-full object-cover" />
              </div>
              <div className="bg-secondary px-3.5 py-3 rounded-2xl rounded-tl-sm">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Quick Prompts + Input */}
        <div className="shrink-0 border-t border-border bg-background p-3 sm:p-3.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] space-y-2.5">
          <div className="flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((topic) => (
              <button
                key={topic}
                type="button"
                disabled={isLoading}
                onClick={() => sendMessage(topic)}
                className="px-2.5 py-1 text-xs font-medium rounded-lg bg-secondary/80 hover:bg-primary/15 text-foreground hover:text-primary border border-border/60 transition-colors"
              >
                {topic}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex gap-2"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Jeevan..."
              className="flex-1 h-10 rounded-full bg-secondary/60 border border-border/50 text-sm focus-visible:ring-1"
              disabled={isLoading}
            />
            <Button
              type="submit"
              size="icon"
              disabled={isLoading || !input.trim()}
              className="h-10 w-10 rounded-full bg-primary hover:bg-primary/90 shrink-0"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </div>
    </>
  );
};

export default AIChatbot;
