import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { brand, waLink } from '@/lib/brand';

export default function WhatsAppButton() {
  return (
    <a
      href={waLink(`Hello ${brand.name}, I'd like to enquire about your furniture collection.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 group flex items-center gap-3 bg-[#25D366] text-white rounded-full shadow-lg shadow-black/20 p-4 transition-all duration-500 ease-premium hover:scale-105 hover:shadow-xl"
    >
      <MessageCircle className="w-6 h-6 flex-shrink-0" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-medium tracking-wide opacity-0 transition-all duration-500 ease-premium group-hover:max-w-[120px] group-hover:opacity-100">
        Chat with us
      </span>
    </a>
  );
}
