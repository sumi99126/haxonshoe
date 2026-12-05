import React, { useState, useEffect, useRef } from 'react';
import { buildWhatsAppLink } from '../utils/whatsapp';
import './ChatLauncher.css';

export interface ChatLauncherProps {
  productContext?: { id: string; name: string };
}

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'assistant',
  text: 'Salam! Welcome to HAXON. How can we help you today?',
};

const REDIRECT_REPLY =
  'Thanks! Continuing on WhatsApp so our assistant can help you...';

const QUICK_REPLIES: string[] = [
  'Check size & availability',
  'Track my order',
  'Return / exchange policy',
  'Talk to the team',
];

const AssistantIcon: React.FC<{ className?: string; size?: number }> = ({
  className,
  size = 24,
}) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 13h2.5a2 2 0 0 1 2 2v2.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V11a9 9 0 0 1 18 0v6.5a2 2 0 0 1-2 2h-.5a2 2 0 0 1-2-2V15a2 2 0 0 1 2-2H21" />
    <path d="M21 17.5a4 4 0 0 1-4 4h-3" />
    <circle cx="13" cy="21.5" r="1.1" fill="currentColor" stroke="none" />
  </svg>
);

export const ChatLauncher: React.FC<ChatLauncherProps> = ({ productContext }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [inputValue, setInputValue] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [lastWhatsAppLink, setLastWhatsAppLink] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    inputRef.current?.focus();

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches;
      messagesEndRef.current?.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  }, [messages, isOpen]);

  const sendMessage = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;

    const prefixedMessage = productContext
      ? `Re: ${productContext.name} (${productContext.id}) - ${trimmed}`
      : trimmed;

    const whatsappUrl = buildWhatsAppLink(prefixedMessage);

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    const timestamp = Date.now().toString();
    setMessages((prev) => [
      ...prev,
      { id: `user-${timestamp}`, sender: 'user', text: trimmed },
      { id: `assistant-${timestamp}`, sender: 'assistant', text: REDIRECT_REPLY },
    ]);
    setLastWhatsAppLink(whatsappUrl);
    setInputValue('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  return (
    <div className="chat-launcher-root">
      {isOpen && (
        <section
          className="chat-panel"
          role="dialog"
          aria-label="HAXON Support Chat"
        >
          {/* Header */}
          <div className="chat-panel-header">
            <div className="chat-header-info">
              <div className="chat-header-title-row">
                <AssistantIcon className="chat-header-assistant-icon" size={20} />
                <h3 className="chat-header-title">HAXON Support</h3>
              </div>
              <p className="chat-header-subtitle">Typically replies in minutes</p>
              {productContext && (
                <div className="chat-product-context" title={productContext.name}>
                  Asking about: {productContext.name}
                </div>
              )}
            </div>

            <button
              type="button"
              className="chat-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="chat-messages-area">
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-bubble-row ${msg.sender}`}>
                <div className={`chat-bubble ${msg.sender}`}>{msg.text}</div>
              </div>
            ))}

            {lastWhatsAppLink && (
              <div className="chat-fallback-wrap">
                <a
                  href={lastWhatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="chat-fallback-btn"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39.01.56.01.18 0 .42-.07.66.5.24.58.82 2.01.89 2.15.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.3.38-.43.51-.14.15-.29.31-.12.6.17.29.74 1.22 1.59 1.98 1.1.98 2.02 1.28 2.31 1.43.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
                  </svg>
                  <span>Open WhatsApp</span>
                </a>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick-Reply Chips */}
          {!lastWhatsAppLink && (
            <div className="chat-chips-row">
              {QUICK_REPLIES.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  className="chat-chip-btn"
                  onClick={() => sendMessage(chip)}
                >
                  {chip}
                </button>
              ))}
            </div>
          )}

          {/* Input Bar */}
          <form className="chat-input-form" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              className="chat-text-input"
              placeholder="Write a message..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
            />
            <button
              type="submit"
              className="chat-send-btn"
              disabled={!inputValue.trim()}
              aria-label="Send message"
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </form>
        </section>
      )}

      {/* Floating Launcher Button + Tooltip */}
      <div className="chat-launcher-control">
        <button
          type="button"
          className="chat-launcher-btn"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Close chat' : 'Open chat assistant'}
        >
          {isOpen ? (
            <svg
              className="chat-launcher-icon"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <>
              <AssistantIcon className="chat-launcher-icon" size={26} />
              <span className="chat-online-dot" aria-hidden="true" />
            </>
          )}
        </button>

        {!isOpen && (
          <span className="chat-launcher-tooltip" role="tooltip">
            Chat with HAXON Assistant
          </span>
        )}
      </div>
    </div>
  );
};

export default ChatLauncher;
