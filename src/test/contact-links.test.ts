import { describe, expect, it } from "vitest";
import { contact, whatsappMessageHref } from "../lib/site";

describe("Official contact number", () => {
  it("uses the approved number for visible contact details and telephone calls", () => {
    expect(contact.phone).toBe("+91 97016 10222");
    expect(contact.phoneHref).toBe("tel:+919701610222");
  });

  it("directs every shared WhatsApp link to the approved number with its message intact", () => {
    const links = [
      [contact.whatsappHref, "Hello Land Raksha, I would like to enquire about property monitoring."],
      [contact.whatsappEnquireHref, "Hello Land Raksha, I would like to enquire about property monitoring."],
      [contact.whatsappRegisterHref, "Hello Land Raksha, I would like to register my property. My survey number, village and property type are:"],
      [contact.whatsappSubscribeHref, "Hello Land Raksha, I would like to subscribe to a protection plan. Please guide me."],
    ];
    for (const [href, message] of links) {
      if (!href || !message) throw new Error("Missing contact link or message");
      const url = new URL(href);
      expect(url.origin).toBe("https://wa.me");
      expect(url.pathname).toBe("/919701610222");
      expect(url.searchParams.get("text")).toBe(message);
    }
  });

  it("preserves the sample report request and enquiry details when generating WhatsApp links", () => {
    for (const message of [
      "Hi Land Raksha, I would like to request the full Sample Inspection Report PDF.",
      "Hello Land Raksha, I would like to enquire about property monitoring.\nName: Test Owner\nProperty location / Mandal: Hyderabad",
    ]) {
      expect(whatsappMessageHref(message)).toBe(`https://wa.me/919701610222?text=${encodeURIComponent(message)}`);
    }
  });
});