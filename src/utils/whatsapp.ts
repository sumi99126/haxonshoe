export const buildWhatsAppLink = (message: string): string => {
  const number = (import.meta.env.VITE_WHATSAPP_NUMBER ?? '').replace(/[^\d]/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};
