import { WhatsAppIcon } from "./WhatsAppIcon";

const WhatsAppButton = () => (
  <a
    href="https://wa.me/917377201055?text=Hi%2C%20I%20am%20interested%20in%20your%20elevator%20services.%20Please%20share%20details."
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#25D366] text-primary-foreground px-4 py-3 rounded-full shadow-elevated hover:-translate-y-1 transition-all duration-300"
    aria-label="Chat on WhatsApp"
  >
    <WhatsAppIcon className="w-5 h-5" />
    <span className="hidden sm:inline text-sm font-medium">WhatsApp Us</span>
  </a>
);

export default WhatsAppButton;
