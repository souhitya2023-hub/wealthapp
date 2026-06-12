import { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';

const QUICK_CHIPS = [
  "📊 Review my portfolio",
  "💰 How to save tax?",
  "🎯 Best SIP for beginners?",
  "🛡️ Do I need term insurance?",
  "📈 How does ELSS work?",
];

const BOT_RESPONSES = [
  "That's a great question! Based on your current portfolio allocation, I'd recommend reviewing your asset mix. Equities should typically form 60-70% of your portfolio at your age.",
  "Tax planning is crucial! Under Section 80C, you can claim up to ₹1.5L deduction. ELSS funds, PPF, and life insurance premiums all qualify.",
  "For SIP beginners, start with index funds or large-cap funds. They offer stability and decent returns. Even ₹500/month can make a big difference over 10-15 years!",
  "Insurance is your financial safety net. A term plan of 15-20x your annual income is ideal. At your income level, a ₹1 Cr cover would cost around ₹8,000-12,000/year.",
  "ELSS (Equity Linked Savings Scheme) offers tax benefits under 80C with just a 3-year lock-in — the shortest among all 80C options. They also have potential for higher returns than FDs.",
];

const INITIAL_MESSAGES = [
  {
    id: 1,
    from: 'bot',
    text: "Hi Nikhil! 👋 I'm FinHelp AI. I can help with investments, tax, budgeting, insurance, and more. What's on your mind today?",
  },
  {
    id: 2,
    from: 'user',
    text: "How should I build an emergency fund?",
  },
  {
    id: 3,
    from: 'bot',
    text: "Great question! An emergency fund should cover **3–6 months of expenses**. Based on your monthly spend of ₹42,800, aim for ₹1,28,400 to ₹2,56,800. You currently have ₹3,45,000 in your Emergency Fund goal — you're actually in great shape! 🎉\n\nHere's what I'd suggest:\n• Keep it in a High-Interest Savings Account or Liquid Fund\n• Don't invest it in stocks — accessibility matters most\n• Top it up annually as your expenses grow",
  },
  {
    id: 4,
    from: 'user',
    text: "What about SIP investing?",
  },
  {
    id: 5,
    from: 'bot',
    text: "SIPs (Systematic Investment Plans) are one of the best ways to invest in mutual funds. Key benefits: rupee cost averaging, disciplined investing, and compounding. A simple starter plan: ₹5,000/mo in a large-cap fund + ₹3,000/mo in a small-cap fund can grow significantly over 10 years.",
  },
];

function renderBotText(text) {
  const paragraphs = text.split('\n\n');
  return paragraphs.map((para, pi) => {
    const lines = para.split('\n');
    const content = lines.map((line, li) => {
      const segments = line.split(/\*\*(.+?)\*\*/g);
      const rendered = segments.map((seg, si) =>
        si % 2 === 1 ? <strong key={si}>{seg}</strong> : seg
      );
      return (
        <span key={li}>
          {rendered}
          {li < lines.length - 1 && <br />}
        </span>
      );
    });
    return (
      <p key={pi} style={{ margin: pi > 0 ? '8px 0 0 0' : '0' }}>
        {content}
      </p>
    );
  });
}

export default function FinHelpBot({ setActivePage }) {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const botIndexRef = useRef(0);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  function handleSend() {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg = { id: Date.now(), from: 'user', text: trimmed };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    const idx = botIndexRef.current % BOT_RESPONSES.length;
    botIndexRef.current += 1;

    setTimeout(() => {
      const botMsg = {
        id: Date.now() + 1,
        from: 'bot',
        text: BOT_RESPONSES[idx],
      };
      setMessages(prev => [...prev, botMsg]);
    }, 600);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleSend();
  }

  function handleChip(chip) {
    setInput(chip);
  }

  return (
    <div className="col gap-16">

      {/* Header */}
      <div className="col gap-8">
        <div className="row gap-8">
          <span className="t2 bold">FinHelp AI</span>
          <span className="row gap-8" style={{ alignItems: 'center' }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: '#22c55e',
                display: 'inline-block',
                flexShrink: 0,
              }}
            />
            <span className="sm" style={{ color: '#22c55e' }}>Online</span>
          </span>
        </div>
        <span className="xs" style={{ color: '#9ca3af' }}>Your 24/7 financial assistant</span>
      </div>

      {/* Quick suggestion chips */}
      <div className="chip-row">
        {QUICK_CHIPS.map((chip) => (
          <button
            key={chip}
            className="chip"
            onClick={() => handleChip(chip)}
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Chat area */}
      <div className="chat-area">
        <div className="chat-msgs">
          {messages.map((msg) => {
            if (msg.from === 'user') {
              return (
                <div key={msg.id} className="chat-row me">
                  <div className="bubble me">{msg.text}</div>
                </div>
              );
            }
            return (
              <div key={msg.id} className="chat-row">
                <div className="bot-ava">AI</div>
                <div className="bubble bot">{renderBotText(msg.text)}</div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Chat input bar */}
        <div className="chat-bar">
          <input
            className="input"
            style={{ flex: 1 }}
            placeholder="Ask me anything about your finances..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="btn btn-accent" onClick={handleSend}>
            <Send size={16} />
            Send
          </button>
        </div>
      </div>

    </div>
  );
}
