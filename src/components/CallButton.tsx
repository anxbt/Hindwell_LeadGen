import { Phone } from "lucide-react";

const CallButton = () => (
  <a
    href="tel:+917008201055"
    className="fixed bottom-20 right-6 z-50 flex items-center gap-2 bg-primary text-primary-foreground px-4 py-3 rounded-full shadow-elevated hover:-translate-y-1 transition-all duration-300"
    aria-label="Call Us"
  >
    <Phone className="w-5 h-5" />
    <span className="hidden sm:inline text-sm font-medium">Call Us</span>
  </a>
);

export default CallButton;
