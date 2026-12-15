// Site content for Land Raksha. Wording follows the owner's approved copy.

export const hero = {
  eyebrow: "Land & Property Monitoring · Hyderabad & Telangana",
  titleLead: "Your Land. Our Responsibility.",
  titleTurn: "Your Peace of Mind.",
  text: "Land Raksha provides scheduled physical property inspections, GPS-tagged photographs, documented reports and local assistance for owners who cannot be on site.",
  primaryCta: "Contact us",
  secondaryCta: "Explore our plans",
};

export const stats = [
  { value: "6", label: "Checks in every property visit" },
  { value: "100%", label: "GPS-tagged inspection evidence" },
  { value: "3", label: "Annual protection plans" },
  { value: "24h", label: "Target to inform you of an observed issue" },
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
      body: "Visible encroachment, dumping or damage observed on a visit is reported to you, normally within 24 hours.",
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
    body: "Local vendors for cleaning, vegetation removal, fencing and repairs, coordinated with quotations and your written approval. Vendor charges are separate.",
    points: ["Vendor coordination", "Quotation and approval", "Before and after records"],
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
  { title: "Contact Land Raksha", body: "Call, WhatsApp, email or use the enquiry form. No sign-up or registration is needed." },
  { title: "Share basic property details", body: "Tell us the property type, village or mandal, survey number if available, and your concerns." },
  { title: "Discuss requirements and arrange a site visit", body: "We talk through what you need and arrange a first visit to understand the property." },
  { title: "Select a suitable protection plan", body: "Choose Basic, Active or Premium Raksha based on how often you want the property visited." },
  { title: "Confirm subscription and onboarding", body: "We confirm the plan, payment and visit schedule, and record baseline photographs." },
  { title: "Receive scheduled inspections and reports", body: "Our field team visits on schedule and sends GPS-tagged photographs and a report on WhatsApp and email." },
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
      "Monthly condition update after each visit",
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
    body: "Your visit schedule is agreed at onboarding and followed through the year, so nothing is left to a reminder.",
  },
  {
    title: "Transparent subscriptions",
    body: "One annual price, a clear inspection count and no surprise charges for third-party work.",
  },
  {
    title: "Named field executives",
    body: "Local field staff assigned to your property and named on every report.",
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

export const visitChecklist = [
  "Boundary stones and markers photographed from fixed viewpoints",
  "Fencing, gates and wall condition checked and photographed",
  "Encroachment, dumping or new construction observed and reported",
  "Vegetation, access route and standing water reviewed",
  "Structure, locks and utilities checked for houses and villas",
  "GPS coordinates, accuracy and timestamp recorded for every photograph",
];

export const faqs = [
  {
    q: "Which locations do you serve?",
    a: "We serve land and property in Hyderabad and selected parts of Telangana. Share your village or mandal and we will confirm honestly whether we can cover it before you subscribe.",
  },
  {
    q: "How often will my property be inspected?",
    a: "Basic Raksha includes 6 physical visits a year (about every two months), Active Raksha 12 (about monthly) and Premium Raksha 24 (about twice a month).",
  },
  {
    q: "What do the GPS-tagged photographs show?",
    a: "Each photograph records the device’s coordinates, accuracy and time. They are a useful record of the visit, but like any phone photograph they are not tamper-proof legal proof.",
  },
  {
    q: "Can you prevent encroachment?",
    a: "No service can guarantee that. We observe and photograph visible boundary changes, new construction, dumping or occupation signs and inform you, normally within 24 hours of the visit, so you can act early.",
  },
  {
    q: "Are maintenance costs included in the plan?",
    a: "No. Cleaning, vegetation removal, fencing, repairs, materials and government fees are charged separately. We share a quotation first and work starts only after your approval.",
  },
  {
    q: "I own more than one property. How does that work?",
    a: "Each property needs its own plan. Tell us about all of them and we will suggest a suitable plan for each.",
  },
  {
    q: "How do I subscribe?",
    a: "Contact us, share your property details, and after we discuss your requirements we confirm the plan, send payment details and agree the visit schedule. There is no app or portal to register on.",
  },
  {
    q: "How will I receive reports?",
    a: "After each inspection you receive the photographs and a written report on WhatsApp and email.",
  },
];

export const planDetails = {
  inspection: [
    "Boundary stones, markers and fencing checked and photographed",
    "Visible encroachment, dumping or new construction observed",
    "Vegetation, access and standing water reviewed",
    "Structure, locks and visible utilities checked for houses and villas",
    "GPS-tagged, time-stamped photographs from fixed viewpoints",
  ],
  reports: [
    "Inspection report with photographs after every physical visit (all plans)",
    "Active Raksha: a monthly condition update based on that month’s visit",
    "Premium Raksha: a detailed monthly summary covering both visits that month",
    "Active and Premium: bi-annual Encumbrance Certificate check results",
  ],
  excluded: [
    "Cleaning, vegetation removal and debris clearing",
    "Fencing, wall, gate and building repairs",
    "Materials, vendor and labour charges",
    "Government fees, surveyor fees and document charges",
  ],
  extra: [
    "Additional or urgent visits outside your plan",
    "Property assistance such as surveyor accompaniment or document collection",
    "Maintenance coordination for vendor work",
  ],
  visitsVsUpdates:
    "A physical inspection means our field executive visits the property in person. A monthly condition update is a written summary we send based on those visits — it is not an extra visit. Active Raksha includes one visit a month; Premium Raksha includes two.",
};
