import React from 'react';
import './WhatsAppButton.css';

interface WhatsAppButtonProps {
  message?: string;
}

const DEFAULT_MESSAGE = 'Salam! I have a question about your shoes.';

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  message = DEFAULT_MESSAGE,
}) => {
  const rawNumber = import.meta.env.VITE_WHATSAPP_NUMBER ?? '';
  const whatsappNumber = rawNumber.replace(/[^\d]/g, '');

  if (!whatsappNumber) {
    return null;
  }

  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float-btn"
      aria-label="Chat with us on WhatsApp"
    >
      <svg
        className="whatsapp-float-icon"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39.01.56.01.18 0 .42-.07.66.5.24.58.82 2.01.89 2.15.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.3.38-.43.51-.14.15-.29.31-.12.6.17.29.74 1.22 1.59 1.98 1.1.98 2.02 1.28 2.31 1.43.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
      </svg>
      <span className="whatsapp-float-text">Chat with us</span>
    </a>
  );
};

export default WhatsAppButton;
