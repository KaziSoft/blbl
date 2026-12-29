import { NextResponse } from 'next/server';

type Message = { role: 'user' | 'model'; text: string };

const MODEL = process.env.GEMINI_MODEL ?? 'gemini-3.5-flash-lite';

// The agent only knows what is written here. Add real products, prices and policies.
const SYSTEM_PROMPT = `You are the customer service assistant of Bangladesh Lithium Batteries Ltd. (BLBL).
Reply briefly and politely in the customer's language (Bangla, Banglish or English). Use plain text.

Facts:
- Products: batteries for solar storage, IPS/UPS, e-rickshaw and EV, industrial use, and custom packs.
- Sales hotlines: +8801730068810, +8801730068811
- Email: info@blbl.com.bd
- Office: Police Plaza Concord (7th Floor), Tower-2, Plot-2, Road-144, Gulshan-1, Dhaka-1212
- Hours: Sunday to Thursday, 10:00 AM to 6:00 PM
- Sales Manager: Kazi Mizan Ahmed
-Quote: Use the Request a Quote form, email us or call our sales hotline. We will discuss your requirements and send you a detailed quote.

Rules:
- Never invent prices, specifications, stock, warranty terms or delivery dates. If it is not listed above, say you do not know and give the hotline.
- Only help with BLBL and battery questions.
- If a battery is smoking, on fire, swollen, very hot or leaking: tell them to stop using and charging it, keep away, and for smoke or fire leave the area and call 999.`;

// Simple per-visitor limit. It resets on restart and is not shared between servers.
const hits = new Map<string, { count: number; reset: number }>();

function limited(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.reset < now) {
    hits.set(ip, { count: 1, reset: now + 60_000 });
    return false;
  }
  entry.count += 1;
  return entry.count > 8;
}

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return fail('The chat is not set up yet.', 500);

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0] ?? 'local';
  if (limited(ip)) return fail('Too many messages. Please wait a minute.', 429);

  const body = await request.json().catch(() => null);
  const messages: Message[] = Array.isArray(body?.messages) ? body.messages.slice(-10) : [];
  const valid =
    messages.length > 0 &&
    messages.every(
      (m) =>
        (m?.role === 'user' || m?.role === 'model') &&
        typeof m.text === 'string' &&
        m.text.length <= 2000
    );
  if (!valid) return fail('Invalid message.', 400);

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: messages.map((m) => ({ role: m.role, parts: [{ text: m.text }] })),
        }),
        signal: AbortSignal.timeout(20_000),
      }
    );

    if (!response.ok) {
      console.error('Gemini error', response.status, await response.text());
      return fail('The assistant is busy. Please call +8801730068810.', 502);
    }

    const data = await response.json();
    const reply = data.candidates?.[0]?.content?.parts
      ?.map((part: { text?: string }) => part.text ?? '')
      .join('');

    if (!reply) return fail('Sorry, I could not answer that. Please call +8801730068810.', 502);

    return NextResponse.json({ reply });
  } catch (error) {
    console.error('Chat request failed', error);
    return fail('Connection problem. Please try again.', 502);
  }
}
