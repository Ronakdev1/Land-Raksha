// Site content for Land Raksha. Wording follows the owner's approved copy.

export const tagline = "Your Property. Our Responsibility. Your Peace of Mind.";

export const hero = {
  eyebrow: "Land & Property Monitoring · Hyderabad & Telangana",
  titleLead: "Own property in Hyderabad?",
  titleTurn: "Living somewhere else?",
  text: "Your property deserves attention even when you are miles away. Land Raksha provides scheduled physical inspections, GPS-tagged reports and reliable local property assistance.",
  primaryCta: "Protect my property",
  secondaryCta: "Explore our plans",
};

export const stats = [
  { value: "6", label: "Checks in every property visit" },
  { value: "100%", label: "GPS-tagged inspection evidence" },
  { value: "3", label: "Annual protection plans" },
  { value: "24h", label: "Incident escalation window" },
];

export const problems = [
  {
    title: "You cannot visit regularly",
    body: "Flights, visas and work schedules make quarterly visits impossible, so months pass without anyone standing on the land.",
  },
  {
    title: "Risk of unauthorised occupation",
    body: "Vacant plots attract attention. Small encroachments along a boundary can become permanent before an owner ever notices.",
  },
  {
    title: "Boundary and fencing deterioration",
    body: "Stones shift, fencing rusts, gates fail. Without photographs you cannot tell normal wear from deliberate damage.",
  },
  {
    title: "Unnoticed property damage",
    body: "Water seepage, cracked walls, broken gates and storm damage are cheapest to fix early and expensive to discover late.",
  },
  {
    title: "Vegetation and maintenance problems",
    body: "Overgrowth hides boundaries, blocks access and signals to everyone that nobody is watching the property.",
  },
  {
    title: "No trusted local assistance",
    body: "Relatives are reluctant, brokers have conflicts of interest, and there is no verified professional to simply go and look.",
  },
];

export const solution = {
  eyebrow: "Our solution",
  title: "Your trusted local eyes on the ground.",
  text: "Land Raksha is not a security agency and not a broker. We are a documented monitoring service: scheduled visits, fixed viewpoints, honest reports and a local team you can call.",
  disclaimer:
    "We never describe a photograph as tamper-proof proof of presence, and we never promise that a property cannot be occupied. We promise that someone reliable will look, record and tell you the truth on schedule.",
  features: [
    {
      title: "Scheduled property inspections",
      body: "Visits planned from your plan and assigned to a verified field executive in your area.",
    },
    {
      title: "GPS-tagged photographs",
      body: "Every visit records device coordinates, accuracy and timestamp, with the limits of that evidence stated openly.",
    },
    {
      title: "Inspection reports",
      body: "A branded report with checklist findings, observations and recommendations, downloadable as a PDF.",
    },
    {
      title: "Property condition history",
      body: "A permanent health record for each property, including before and after photographs.",
    },
    {
      title: "Maintenance coordination",
      body: "Verified vendors, written quotations and your approval before any paid work begins.",
    },
    {
      title: "Incident alerts",
      body: "Encroachment, dumping or damage flagged to you immediately, with escalation where needed.",
    },
  ],
};

export const audiences = [
  {
    title: "NRIs",
    body: "Own land in Hyderabad while living in the USA, UAE, UK, Singapore or Australia. Get scheduled visits and evidence in your timezone.",
  },
  {
    title: "Owners outside Hyderabad",
    body: "Living in Bengaluru, Chennai, Mumbai, Pune or Delhi with property back home. Monthly oversight without a flight.",
  },
  {
    title: "Hyderabad residents",
    body: "Live in the city but your plot is in Patancheru, Shadnagar or Medchal. We cover the distance so you do not have to.",
  },
  {
    title: "Agricultural landowners",
    body: "Farmland needs eyes on the ground through the season. Boundary, access and encroachment observations, documented.",
  },
  {
    title: "Property investors",
    body: "Multiple plots across districts. One team, one point of contact, consistent reports for every property you hold.",
  },
];

export const services = [
  {
    id: "land-monitoring",
    title: "Land Monitoring",
    body: "Scheduled physical visits to open plots and agricultural land, with boundary checks and photographic evidence from fixed viewpoints.",
    points: ["Boundary stone checks", "Encroachment observation", "Vegetation and access review"],
  },
  {
    id: "property-monitoring",
    title: "Property Monitoring",
    body: "Oversight for independent houses, villas and constructed property while you are away, including visible damage and occupancy checks.",
    points: ["Exterior condition review", "Lock and gate observation", "Utility and seepage checks"],
  },
  {
    id: "maintenance-coordination",
    title: "Maintenance Coordination",
    body: "Verified local vendors for cleaning, vegetation removal, fencing and repairs, coordinated with quotations and your written approval.",
    points: ["Vendor verification", "Quotation and approval", "Before and after records"],
  },
  {
    id: "property-assistance",
    title: "Property Assistance",
    body: "On-ground help for document collection, utility visits, surveyor accompaniment and site presence when you cannot be there.",
    points: ["Site presence", "Document collection", "Surveyor coordination"],
  },
  {
    id: "document-encumbrance-monitoring",
    title: "Document & Encumbrance Monitoring",
    body: "Keep your property documents organised and stay informed about entries in available encumbrance records. We share findings for your review, without treating an EC as a guarantee of clear title.",
    points: ["Property document review and record keeping", "Bi-annual Encumbrance Certificate (EC) check", "New encumbrance entries flagged for owner review"],
  },
];

export const steps = [
  {
    title: "Enquire and register your property",
    body: "Send us your plot or house details, survey number, location and documents on WhatsApp, email or by phone, and our team opens your file.",
  },
  {
    title: "Choose your protection plan",
    body: "Select Basic, Active or Premium Raksha based on how closely you want the property watched.",
  },
  {
    title: "Complete onboarding",
    body: "Our team verifies the property, records baseline photographs and fixes the inspection viewpoints.",
  },
  {
    title: "Our field team visits",
    body: "A verified field executive reaches the property on schedule, captures GPS-tagged photographs and walks the checklist.",
  },
  {
    title: "Receive inspection reports",
    body: "A branded report with findings, observations and evidence reaches you on WhatsApp and email.",
  },
  {
    title: "Stay informed wherever you live",
    body: "Follow property health from one report to the next, raise maintenance requests and escalate incidents without flying down.",
  },
];

export type Mode = {
  key: "enquire" | "register" | "subscribe";
  step: string;
  title: string;
  text: string;
  cta: string;
  note: string;
};

export const modes: Mode[] = [
  {
    key: "enquire",
    step: "01",
    title: "Enquire",
    text: "Tell us the property, your survey number and village, and what you are worried about. We will tell you honestly whether we can serve it now.",
    cta: "Send an enquiry",
    note: "No obligation. We reply in writing with what we can and cannot do.",
  },
  {
    key: "register",
    step: "02",
    title: "Register your property",
    text: "Send your plot or house details, survey number, location and documents on WhatsApp or email, and our team opens your file with baseline photographs.",
    cta: "Register on WhatsApp",
    note: "We confirm the file, the viewpoints and the first visit date before anyone goes.",
  },
  {
    key: "subscribe",
    step: "03",
    title: "Subscribe to a plan",
    text: "Choose Basic, Active or Premium Raksha. We send the payment link, confirm your inspection schedule and start the year of monitoring.",
    cta: "See protection plans",
    note: "Annual plans from ₹6,999, exclusive of GST.",
  },
];

export type Plan = {
  name: string;
  summary: string;
  price: string;
  cadence: string;
  note: string;
  inspections: string;
  features: string[];
  frequency: string;
  recommended?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Basic Raksha",
    summary: "Steady oversight for a single plot you cannot visit often.",
    price: "6,999",
    cadence: "year",
    note: "Exclusive of GST · 6 inspections",
    inspections: "6",
    features: [
      "6 physical inspections annually",
      "GPS-tagged photographs",
      "Inspection reports",
      "Boundary and visible encroachment observations",
      "WhatsApp and email notifications",
      "Basic maintenance reminders",
      "Maintenance vendor coordination on request",
    ],
    frequency: "One inspection approximately every two months",
  },
  {
    name: "Active Raksha",
    summary: "Our most chosen plan for NRIs and outstation owners.",
    price: "11,999",
    cadence: "year",
    note: "Exclusive of GST · 12 inspections",
    inspections: "12",
    features: [
      "12 physical inspections annually",
      "All Basic services",
      "Bi-annual Encumbrance Certificate (EC) check",
      "Monthly property condition reporting",
      "Detailed surroundings observations",
      "Priority issue notifications",
      "Cleaning and maintenance coordination",
      "One annual property condition review",
      "Dedicated customer support contact",
    ],
    frequency: "One inspection approximately every month",
    recommended: true,
  },
  {
    name: "Premium Raksha",
    summary: "Close watch for high-value land, multiple concerns and investors.",
    price: "19,999",
    cadence: "year",
    note: "Exclusive of GST · 24 inspections",
    inspections: "24",
    features: [
      "24 physical inspections annually",
      "All Active services",
      "Bi-annual Encumbrance Certificate (EC) check",
      "Two visits per month",
      "Priority field-team scheduling",
      "Detailed monthly property condition summaries",
      "Maintenance and fencing coordination",
      "Quarterly customer review",
      "Priority incident escalation",
    ],
    frequency: "Two visits approximately every month",
  },
];

export const reasons = [
  {
    title: "GPS-tagged evidence",
    body: "Every inspection records device coordinates, accuracy and timestamp, with the limitations stated plainly.",
  },
  {
    title: "Scheduled inspections",
    body: "Visits are generated from your plan the moment payment is verified, so nothing is left to a reminder.",
  },
  {
    title: "Transparent subscriptions",
    body: "One annual price, a clear inspection count and no surprise charges for third-party work.",
  },
  {
    title: "Verified field executives",
    body: "Background-verified local staff, assigned to your property and identified on every report.",
  },
  {
    title: "Property-specific reports",
    body: "Reports built around your property, its boundaries and its history, not generic visit notes.",
  },
  {
    title: "Reliable local coordination",
    body: "Verified vendors for cleaning, fencing and repairs, always quoted and approved before work begins.",
  },
];

export const testimonials = [
  {
    name: "Karthik R.",
    location: "Fremont, California (USA)",
    property: "Plot in Shadnagar",
    plan: "Active Raksha",
    quote:
      "Living in the Bay Area, relying on relatives to check my plot felt uncomfortable. Land Raksha’s monthly GPS-tagged PDF reports and consistent photo angles give me complete peace of mind without having to fly down.",
  },
  {
    name: "Meenakshi S.",
    location: "Dubai (UAE)",
    property: "Villa Plot in Mokila",
    plan: "Premium Raksha",
    quote:
      "We noticed boundary stone shifting and heavy monsoon overgrowth on one of their scheduled visits. They sent a clear vendor quote, waited for my written approval, and shared before-and-after photos within 48 hours.",
  },
  {
    name: "Sandeep Reddy",
    location: "Bengaluru, Karnataka",
    property: "Open Plot in Patancheru",
    plan: "Active Raksha",
    quote:
      "Even though Bengaluru is a short flight away, work never lets me visit. Having bi-annual EC checks alongside physical inspections makes Land Raksha feel like a proper professional firm rather than a casual local agent.",
  },
  {
    name: "Anitha Krishnan",
    location: "Chennai, Tamil Nadu",
    property: "Agricultural Land near Chevella",
    plan: "Basic Raksha",
    quote:
      "What stood out was their honesty—they didn’t overpromise, they simply showed up on the exact scheduled date, walked the perimeter, and sent a structured report on WhatsApp and email.",
  },
  {
    name: "Dr. Venkatesh Rao",
    location: "Jubilee Hills, Hyderabad",
    property: "Farmland in Medchal",
    plan: "Active Raksha",
    quote:
      "I live in the city, yet driving 45 km every month to check on our land was impossible. Their field team handles routine checks reliably and flags any surrounding construction immediately.",
  },
];

export const founderNote = {
  title: "Founder’s Note & Credentials",
  quote: "Your property deserves consistent attention, even when you cannot be there. Our approach is simple: visit on schedule, document what we see, and keep you informed honestly. We believe peace of mind starts with clear communication and accountable local care.",
  attribution: "Land Raksha · Founder’s message draft",
  note: "Draft message — awaiting the founder’s approval and signature.",
};

export const visitChecklist = [
  "Boundary stones and markers photographed from fixed viewpoints",
  "Fencing, gates and wall condition checked and photographed",
  "Encroachment, dumping or new construction observed and reported",
  "Vegetation, access route and standing water reviewed",
  "Structure, locks and utilities checked for houses and villas",
  "GPS coordinates, accuracy and timestamp recorded for every photograph",
];
