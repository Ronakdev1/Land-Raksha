const wa = "https://wa.me/919701610222?text=";

export function whatsappMessageHref(message: string) {
  return `${wa}${encodeURIComponent(message)}`;
}

export const contact = {
  name: "Land Raksha",
  phone: "+91 97016 10222",
  phoneHref: "tel:+919701610222",
  address: {
    line1: "#301, Vision Arcade",
    line2: "Cyber Hills, Madhapur",
    city: "Hyderabad - 500081",
    country: "Telangana, India",
  },
  whatsappHref: `${wa}Hello%20Land%20Raksha%2C%20I%20would%20like%20to%20enquire%20about%20property%20monitoring.`,
  whatsappEnquireHref: `${wa}Hello%20Land%20Raksha%2C%20I%20would%20like%20to%20enquire%20about%20property%20monitoring.`,
  whatsappRegisterHref: `${wa}Hello%20Land%20Raksha%2C%20I%20would%20like%20to%20register%20my%20property.%20My%20survey%20number%2C%20village%20and%20property%20type%20are%3A`,
  whatsappSubscribeHref: `${wa}Hello%20Land%20Raksha%2C%20I%20would%20like%20to%20subscribe%20to%20a%20protection%20plan.%20Please%20guide%20me.`,
  email: "care@landraksha.com",
  hours: "Mon–Sat, 9:30 AM – 6:30 PM IST",
};
