'use client';

import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';

type Message = { role: 'user' | 'model'; text: string; error?: boolean };

const GREETING = 'Hello! I am the BLBL assistant. How can I help you?';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'nearest' });
  }, [messages, loading, open]);

  const send = async (event: FormEvent) => {
    event.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const next: Message[] = [...messages, { role: 'user', text }];
    setMessages(next);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.filter((m) => !m.error) }),
      });
      const data = await response.json();
      setMessages([
        ...next,
        response.ok
          ? { role: 'model', text: data.reply }
          : { role: 'model', text: data.error, error: true },
      ]);
    } catch {
      setMessages([...next, { role: 'model', text: 'Connection problem. Please try again.', error: true }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-60 flex flex-col items-end gap-3">
      {open && (
        <section
          aria-label="Customer service chat"
          className="flex h-[min(32rem,70dvh)] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        >
          <header className="bg-lime-500 px-4 py-3 text-slate-900">
            <h2 className="font-bold">BLBL Assistant</h2>
            {/* <p className="text-xs">AI answers can be wrong. Do not share private information.</p> */}
          </header>

          <div aria-live="polite" className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {[{ role: 'model', text: GREETING } as Message, ...messages].map((message, i) => (
              <p
                key={i}
                className={`w-fit max-w-[85%] whitespace-pre-wrap wrap-break-word rounded-2xl px-3 py-2 ${
                  message.role === 'user'
                    ? 'ml-auto bg-slate-900 text-white'
                    : 'bg-lime-100 text-slate-900'
                }`}
              >
                {message.text}
              </p>
            ))}
            {loading && <p className="text-slate-500">Typing…</p>}
            <div ref={endRef} />
          </div>

          <form onSubmit={send} className="flex gap-2 border-t border-slate-200 p-3">
            <input
              autoFocus
              aria-label="Your message"
              value={input}
              maxLength={1000}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type your question"
              className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2 text-base text-slate-900 outline-none focus:border-lime-600"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-lime-500 text-slate-900 disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label={open ? 'Close chat' : 'Open chat'}
        className="grid h-14 w-14 place-items-center rounded-full bg-lime-500 text-slate-900 shadow-lg hover:bg-lime-400 focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
      >
        {open ? <X /> : <MessageCircle />}
      </button>
    </div>
  );
}
