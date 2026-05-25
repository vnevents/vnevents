import { FaWhatsapp } from "react-icons/fa";
import { SITE, waLink } from "@/lib/site";

export default function WhatsAppButton() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${SITE.shortName} on WhatsApp`}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl animate-pulse-ring hover:scale-110 transition-transform"
    >
      <FaWhatsapp className="h-7 w-7" />
    </a>
  );
}
