import { useState, useRef, useEffect } from 'react';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@300;400;600;700&display=swap');

  .chatbot-wrapper * {
    font-family: 'Nunito', sans-serif;
    box-sizing: border-box;
  }

  .chatbot-bubble {
    position: fixed;
    bottom: 28px;
    right: 28px;
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: linear-gradient(135deg, #7c4dff, #e91e8c);
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    box-shadow: 0 4px 20px rgba(124, 77, 255, 0.45);
    z-index: 9999;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .chatbot-bubble:hover {
    transform: scale(1.08);
    box-shadow: 0 6px 28px rgba(124, 77, 255, 0.55);
  }

  .notif-dot {
    position: absolute;
    top: 4px;
    right: 4px;
    width: 11px;
    height: 11px;
    background: #ff5252;
    border-radius: 50%;
    border: 2px solid #fff;
  }

  /* Chat window */
  .chatbot-window {
    position: fixed;
    bottom: 100px;
    right: 28px;
    width: 400px;
    height: 580px;
    background: #ffffff;
    border-radius: 20px;
    box-shadow: 0 16px 56px rgba(0,0,0,0.18);
    z-index: 9998;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    animation: slideUp 0.25s ease;
  }

  @keyframes slideUp {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .chatbot-header {
    background: linear-gradient(135deg, #7c4dff, #e91e8c);
    padding: 18px 20px;
    display: flex;
    align-items: center;
    gap: 13px;
    flex-shrink: 0;
  }

  .chatbot-avatar {
    width: 42px;
    height: 42px;
    background: rgba(255,255,255,0.2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.3rem;
  }

  .chatbot-header-info h4 {
    margin: 0;
    color: #fff;
    font-size: 1rem;
    font-weight: 700;
  }

  .chatbot-header-info span {
    font-size: 0.74rem;
    color: rgba(255,255,255,0.75);
  }

  .chatbot-close {
    margin-left: auto;
    background: rgba(255,255,255,0.15);
    border: none;
    color: #fff;
    font-size: 1rem;
    cursor: pointer;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s;
    flex-shrink: 0;
  }

  .chatbot-close:hover { background: rgba(255,255,255,0.28); }

  /* Messages area */
  .chatbot-messages {
    flex: 1;
    overflow-y: auto;
    padding: 18px 16px 12px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    background: #f8f6ff;
  }

  .chatbot-messages::-webkit-scrollbar { width: 4px; }
  .chatbot-messages::-webkit-scrollbar-thumb { background: #ddd; border-radius: 4px; }

  .msg {
    max-width: 80%;
    padding: 11px 15px;
    border-radius: 16px;
    font-size: 0.875rem;
    line-height: 1.6;
  }

  .msg.bot {
    background: #fff;
    color: #333;
    border-bottom-left-radius: 4px;
    align-self: flex-start;
    box-shadow: 0 1px 5px rgba(0,0,0,0.08);
  }

  .msg.user {
    background: linear-gradient(135deg, #7c4dff, #e91e8c);
    color: #fff;
    border-bottom-right-radius: 4px;
    align-self: flex-end;
  }

  /* FAQ accordion section */
  .chatbot-faq {
    flex-shrink: 0;
    background: #fff;
    border-top: 1px solid #ede9ff;
  }

  .faq-toggle {
    width: 100%;
    background: none;
    border: none;
    padding: 13px 18px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
    font-family: 'Nunito', sans-serif;
    font-size: 0.8rem;
    font-weight: 700;
    color: #7c4dff;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    transition: background 0.15s;
  }

  .faq-toggle:hover { background: #f8f6ff; }

  .faq-toggle .faq-toggle-icon {
    font-size: 1.1rem;
    transition: transform 0.22s ease;
    line-height: 1;
  }

  .faq-toggle .faq-toggle-icon.open {
    transform: rotate(180deg);
  }

  .faq-list {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease;
  }

  .faq-list.open {
    max-height: 280px;
    overflow-y: auto;
  }

  .faq-list::-webkit-scrollbar { width: 4px; }
  .faq-list::-webkit-scrollbar-thumb { background: #e0d9ff; border-radius: 4px; }

  .faq-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 18px;
    border-top: 1px solid #f0ecff;
    cursor: pointer;
    transition: background 0.15s;
  }

  .faq-item:hover { background: #f8f6ff; }

  .faq-item-icon {
    width: 28px;
    height: 28px;
    border-radius: 8px;
    background: #ede9ff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.85rem;
    flex-shrink: 0;
  }

  .faq-item-text {
    font-size: 0.82rem;
    color: #444;
    font-weight: 600;
    line-height: 1.3;
  }

  .faq-item-arrow {
    margin-left: auto;
    color: #bbb;
    font-size: 0.9rem;
    flex-shrink: 0;
  }

  @media (max-width: 440px) {
    .chatbot-window { width: calc(100vw - 24px); right: 12px; height: 520px; }
    .chatbot-bubble { right: 16px; bottom: 16px; }
  }
`;

const QA = [
  { icon: "👤", question: "How do I create an account?", answer: "Click the Sign Up button in the top navbar. Fill in your details and you're good to go! 🎉" },
  { icon: "🔑", question: "How do I sign in?", answer: "Click Sign In in the navbar, enter your credentials and you'll be logged in right away." },
  { icon: "📖", question: "How do I browse books?", answer: "Click Browse in the navbar or go to the homepage. All available books are listed there for you to explore!" },
  { icon: "🛒", question: "How do I add a book to cart?", answer: "On the Browse page, find a book you like and click the Add to Cart button. You'll see your cart count update in the navbar." },
  { icon: "💳", question: "How do I checkout?", answer: "Go to your Cart via the navbar, review your items, then click Proceed to Checkout to complete your payment." },
  { icon: "➕", question: "How do I add a new book?", answer: "Click Add Book in the navbar. Fill in the book details and submit — it will appear in the browse list!" },
  { icon: "🗑️", question: "How do I remove a book from my cart?", answer: "Open your Cart, and click the Remove button next to any book you want to take out." },
  { icon: "🚪", question: "How do I log out?", answer: "When signed in, you'll see a Logout button in the navbar. Click it and you'll be signed out safely." },
];

const GREETING = "Hey there! 👋 I'm the FictionBooks assistant. Ask me anything about the site, or browse the quick questions below!";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);
  const [messages, setMessages] = useState([{ from: 'bot', text: GREETING }]);
  const [showDot, setShowDot] = useState(true);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleQuestion = (qa) => {
    setShowDot(false);
    setFaqOpen(false);
    setMessages(prev => [
      ...prev,
      { from: 'user', text: qa.question },
      { from: 'bot', text: qa.answer },
    ]);
  };

  const handleOpen = () => {
    setOpen(true);
    setShowDot(false);
  };

  return (
    <div className="chatbot-wrapper">
      <style>{styles}</style>

      <button
        className="chatbot-bubble"
        onClick={() => open ? setOpen(false) : handleOpen()}
        aria-label="Open chat"
      >
        {open ? '✕' : '💬'}
        {showDot && !open && <span className="notif-dot" />}
      </button>

      {open && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="chatbot-avatar">📚</div>
            <div className="chatbot-header-info">
              <h4>FictionBooks Help</h4>
              <span>Always here to help</span>
            </div>
            <button className="chatbot-close" onClick={() => setOpen(false)}>✕</button>
          </div>

          <div className="chatbot-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`msg ${msg.from}`}>{msg.text}</div>
            ))}
            <div ref={bottomRef} />
          </div>

          <div className="chatbot-faq">
            <button
              className="faq-toggle"
              onClick={() => setFaqOpen(prev => !prev)}
              aria-expanded={faqOpen}
            >
              <span>Quick questions</span>
              <span className={`faq-toggle-icon${faqOpen ? ' open' : ''}`}>⌃</span>
            </button>

            <div className={`faq-list${faqOpen ? ' open' : ''}`}>
              {QA.map((qa, i) => (
                <div
                  key={i}
                  className="faq-item"
                  onClick={() => handleQuestion(qa)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={e => e.key === 'Enter' && handleQuestion(qa)}
                >
                  <div className="faq-item-icon">{qa.icon}</div>
                  <span className="faq-item-text">{qa.question}</span>
                  <span className="faq-item-arrow">›</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
