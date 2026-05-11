import { useState, useRef, useEffect } from 'react';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@300;400;600;700&display=swap');

  .chatbot-wrapper * {
    font-family: 'Nunito', sans-serif;
    box-sizing: border-box;
  }

  /* Floating bubble button */
  .chatbot-bubble {
    position: fixed;
    bottom: 28px;
    right: 28px;
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: linear-gradient(135deg, #7c4dff, #e91e8c);
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.4rem;
    box-shadow: 0 4px 20px rgba(124, 77, 255, 0.45);
    z-index: 9999;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .chatbot-bubble:hover {
    transform: scale(1.08);
    box-shadow: 0 6px 28px rgba(124, 77, 255, 0.55);
  }

  .chatbot-bubble .notif-dot {
    position: absolute;
    top: 4px;
    right: 4px;
    width: 10px;
    height: 10px;
    background: #ff5252;
    border-radius: 50%;
    border: 2px solid #fff;
  }

  /* Chat window */
  .chatbot-window {
    position: fixed;
    bottom: 96px;
    right: 28px;
    width: 340px;
    max-height: 500px;
    background: #ffffff;
    border-radius: 18px;
    box-shadow: 0 12px 48px rgba(0,0,0,0.15);
    z-index: 9998;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    animation: slideUp 0.25s ease;
  }

  @keyframes slideUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Header */
  .chatbot-header {
    background: linear-gradient(135deg, #7c4dff, #e91e8c);
    padding: 16px 18px;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .chatbot-avatar {
    width: 36px;
    height: 36px;
    background: rgba(255,255,255,0.2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.1rem;
  }

  .chatbot-header-info h4 {
    margin: 0;
    color: #fff;
    font-size: 0.95rem;
    font-weight: 700;
  }

  .chatbot-header-info span {
    font-size: 0.72rem;
    color: rgba(255,255,255,0.75);
  }

  .chatbot-close {
    margin-left: auto;
    background: none;
    border: none;
    color: rgba(255,255,255,0.8);
    font-size: 1.2rem;
    cursor: pointer;
    line-height: 1;
    padding: 0;
    transition: color 0.2s;
  }

  .chatbot-close:hover { color: #fff; }

  /* Messages */
  .chatbot-messages {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    background: #f8f6ff;
  }

  .chatbot-messages::-webkit-scrollbar { width: 4px; }
  .chatbot-messages::-webkit-scrollbar-thumb { background: #ddd; border-radius: 4px; }

  .msg {
    max-width: 82%;
    padding: 10px 14px;
    border-radius: 14px;
    font-size: 0.85rem;
    line-height: 1.55;
  }

  .msg.bot {
    background: #fff;
    color: #333;
    border-bottom-left-radius: 4px;
    align-self: flex-start;
    box-shadow: 0 1px 4px rgba(0,0,0,0.08);
  }

  .msg.user {
    background: linear-gradient(135deg, #7c4dff, #e91e8c);
    color: #fff;
    border-bottom-right-radius: 4px;
    align-self: flex-end;
  }

  /* Quick questions */
  .chatbot-suggestions {
    padding: 10px 16px 14px;
    display: flex;
    flex-direction: column;
    gap: 7px;
    background: #f8f6ff;
    border-top: 1px solid #ede9ff;
  }

  .chatbot-suggestions p {
    font-size: 0.7rem;
    color: #999;
    margin: 0 0 2px;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  .suggestion-btn {
    background: #fff;
    border: 1px solid #e0d9ff;
    border-radius: 20px;
    padding: 7px 14px;
    font-size: 0.78rem;
    color: #7c4dff;
    cursor: pointer;
    text-align: left;
    transition: all 0.18s ease;
    font-family: 'Nunito', sans-serif;
    font-weight: 600;
  }

  .suggestion-btn:hover {
    background: #7c4dff;
    color: #fff;
    border-color: #7c4dff;
  }

  @media (max-width: 400px) {
    .chatbot-window { width: calc(100vw - 32px); right: 16px; }
    .chatbot-bubble { right: 16px; bottom: 16px; }
  }
`;

const QA = [
  {
    question: "How do I create an account?",
    answer: "Click the Sign Up button in the top navbar. Fill in your details and you're good to go! 🎉"
  },
  {
    question: "How do I sign in?",
    answer: "Click Sign In in the navbar, enter your credentials and you'll be logged in right away."
  },
  {
    question: "How do I browse books?",
    answer: "Click Browse in the navbar or go to the homepage. All available books are listed there for you to explore!"
  },
  {
    question: "How do I add a book to cart?",
    answer: "On the Browse page, find a book you like and click the Add to Cart button. You'll see your cart count update in the navbar. 🛒"
  },
  {
    question: "How do I checkout?",
    answer: "Go to your Cart via the navbar, review your items, then click Proceed to Checkout to complete your payment."
  },
  {
    question: "How do I add a new book?",
    answer: "Click Add Book in the navbar. Fill in the book details and submit — it will appear in the browse list!"
  },
  {
    question: "How do I remove a book from my cart?",
    answer: "Open your Cart, and click the Remove button next to any book you want to take out."
  },
  {
    question: "How do I log out?",
    answer: "When you're signed in, you'll see a Logout button in the navbar. Click it and you'll be signed out safely."
  },
];

const GREETING = "Hey there! 👋 I'm the FictionBooks assistant. Ask me anything about the site, or pick a question below!";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([{ from: 'bot', text: GREETING }]);
  const [showDot, setShowDot] = useState(true);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleQuestion = (qa) => {
    setShowDot(false);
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

      {/* Floating bubble */}
      <button className="chatbot-bubble" onClick={() => open ? setOpen(false) : handleOpen()} aria-label="Open chat">
        {open ? '✕' : '💬'}
        {showDot && !open && <span className="notif-dot" />}
      </button>

      {/* Chat window */}
      {open && (
        <div className="chatbot-window">
          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-avatar">📚</div>
            <div className="chatbot-header-info">
              <h4>FictionBooks Help</h4>
              <span>Always here to help</span>
            </div>
            <button className="chatbot-close" onClick={() => setOpen(false)}>✕</button>
          </div>

          {/* Messages */}
          <div className="chatbot-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`msg ${msg.from}`}>{msg.text}</div>
            ))}
            <div ref={bottomRef} />
          </div>

          {/* Suggestions */}
          <div className="chatbot-suggestions">
            <p>Quick questions</p>
            {QA.map((qa, i) => (
              <button key={i} className="suggestion-btn" onClick={() => handleQuestion(qa)}>
                {qa.question}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
