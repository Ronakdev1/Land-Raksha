import { contact } from "../lib/site";

/**
 * The published "Reach us" block. Renders the same content on every page:
 * name, address, then Phone / WhatsApp / Email lines.
 * Colour comes from the parent, so it works on light and dark backgrounds.
 */
export function ReachUs({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <p className="font-semibold">{contact.name}</p>
      <p className="mt-1 leading-relaxed">
        {contact.address.line1}
        <br />
        {contact.address.line2}
        <br />
        {contact.address.city}
        <br />
        {contact.address.country}
      </p>
      <ul className="mt-3 space-y-1">
        <li>
          Phone:{" "}
          <a href={contact.phoneHref} className="hover:underline">
            {contact.phone}
          </a>
        </li>
        <li>
          WhatsApp:{" "}
          <a href={contact.whatsappHref} target="_blank" rel="noreferrer" className="hover:underline">
            {contact.phone}
          </a>
        </li>
        <li>
          Email:{" "}
          <a href={`mailto:${contact.email}`} className="hover:underline">
            {contact.email}
          </a>
        </li>
      </ul>
    </div>
  );
}
