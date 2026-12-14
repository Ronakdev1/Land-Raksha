export const tagline = "Your Property. Our Responsibility. Your Peace of Mind.";

const wa = "https://wa.me/919885623222?text=";

export function whatsappMessageHref(message: string) {
  return `${wa}${encodeURIComponent(message)}`;
}

export const contact = {
  phone: "+91 98856 23222",
  phoneHref: "tel:+919885623222",
  whatsappHref: `${wa}Hello%20Land%20Raksha%2C%20I%20would%20like%20to%20enquire%20about%20property%20monitoring.`,
  whatsappEnquireHref: `${wa}Hello%20Land%20Raksha%2C%20I%20would%20like%20to%20enquire%20about%20property%20monitoring.`,
  whatsappRegisterHref: `${wa}Hello%20Land%20Raksha%2C%20I%20would%20like%20to%20register%20my%20property.%20My%20survey%20number%2C%20village%20and%20property%20type%20are%3A`,
  whatsappSubscribeHref: `${wa}Hello%20Land%20Raksha%2C%20I%20would%20like%20to%20subscribe%20to%20a%20protection%20plan.%20Please%20guide%20me.`,
  email: "care@landraksha.com",
  office: "Banjara Hills, Hyderabad, Telangana",
  streetAddress: "[Building / door number, road name and PIN code to be supplied], Banjara Hills, Hyderabad, Telangana",
  companyRegistration: "[Company registration number to be supplied]",
  gstin: "[GSTIN to be supplied]",
  hours: "Mon–Sat, 9:30 am – 6:30 pm",
};
