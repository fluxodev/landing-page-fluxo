import { Mail } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import type { ContactChannel } from "@/content/home-sections";

export interface ContactChannelsProps {
  items: readonly ContactChannel[];
}

/**
 * Server-rendered list of confirmed commercial contact channels.
 * Reuses the shared WhatsAppIcon and centralized channel definitions from content/.
 */
export default function ContactChannels({ items }: ContactChannelsProps) {
  if (items.length === 0) return null;

  return (
    <ul className="flow-contact-channels" aria-label="Canais diretos de contato">
      {items.map((channel) => (
        <li key={channel.id} className="flow-contact-channels__item">
          <a
            href={channel.href}
            className="flow-contact-channels__link"
            aria-label={`${channel.label}: ${channel.value}`}
            {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            <span className="flow-contact-channels__icon" aria-hidden="true">
              {channel.id === "whatsapp" ? (
                <WhatsAppIcon size={17} />
              ) : (
                <Mail size={16} strokeWidth={1.75} />
              )}
            </span>
            <span className="flow-contact-channels__meta">
              <span className="flow-contact-channels__label">{channel.label}</span>
              <span className="flow-contact-channels__value">{channel.value}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
