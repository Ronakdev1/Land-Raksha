import { MessageCircle } from "lucide-react";
import { whatsappMessageHref } from "../lib/site";

const href = whatsappMessageHref(
  "Hi Land Raksha, I would like to know more about monitoring my property in Telangana.",
);

export function FloatingWhatsApp() {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Land Raksha on WhatsApp"
      className="fixed right-5 bottom-5 z-50 inline-flex h-14 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-lg transition-colors hover:bg-primary/90"
    >
      <MessageCircle aria-hidden="true" className="h-6 w-6" />
      <span className="hidden sm:inline">WhatsApp Chat</span>
    </a>
  );
}
