// Site content for Land Raksha. Wording follows the owner's approved copy.

export const hero = {
  eyebrow: "Land & Property Monitoring · Hyderabad & Telangana",
  titleLead: "Your Land. Our Responsibility.",
  titleTurn: "Your Peace of Mind.",
  text: "Scheduled physical inspections, GPS-tagged photos, 60-second unedited 360° boundary videos, and Bhu Bharati & IGRS record checks across Hyderabad & Telangana.",
  primaryCta: "Contact us",
  secondaryCta: "Explore our plans",
};

export const stats = [
  { value: "6", label: "Checks in every physical visit" },
  { value: "100%", label: "GPS + 360° Video inspection evidence" },
  { value: "72h", label: "Guarantee for emergency incident visits" },
  { value: "24h", label: "Alert to inform you of any observed issue" },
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
  text: "Land Raksha is a pure-play, zero-brokerage land monitoring watchdog—never a broker trying to sell your plot. We provide scheduled visits, fixed-viewpoint GPS photos, unedited 360° boundary videos, and verified record checks so you always know the exact status of your land.",
  features: [
    {
      title: "Scheduled Property Inspections",
      body: "Bi-monthly, monthly, or fortnightly visits assigned to a verified field executive.",
    },
    {
      title: "GPS Photos & 60-Sec 360° Video",
      body: "Every visit includes device coordinates, accuracy (±4 m), timestamp, and an unedited boundary walkthrough video.",
    },
    {
      title: "Bhu Bharati & IGRS EC Checks",
      body: "Periodic online verification of Telangana revenue records and Encumbrance Certificates to flag unauthorized changes early.",
    },
    {
      title: "Branded PDF Inspection Reports",
      body: "Checklist findings, property health status, and visual comparisons delivered via WhatsApp and email.",
    },
    {
      title: "72-Hour Emergency Visits & Maintenance",
      body: "Rapid on-demand response for storm/encroachment alerts, plus pre-approved vendor quotes for fencing or clearing.",
    },
    {
      title: "Day-1 Plot Protection Add-Ons",
      body: "Optional installation of weatherproof \"Protected by Land Raksha\" Property ID boards, kadapa boundary stone re-fixing, and VLT tax assistance.",
    },
  ],
};

export const corePrinciples = [
  {
    title: "100% Zero-Brokerage Conflict",
    body: "We never buy, sell, lease, or broker land. Our only business is unbiased observation and reporting.",
  },
  {
    title: "Verified Local Field Team",
    body: "Every inspection is carried out by background-verified field executives trained in boundary verification and documentation across Hyderabad and Telangana.",
  },
  {
    title: "On-Site Digital Trail",
    body: "All photos and 60-second 360° videos are captured on-site with GPS coordinates and timestamps—never edited or recycled. Coordinates reflect the field device’s accuracy at the time of capture.",
  },
];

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
    note: "Plans from ₹999/month or ₹8,999/year, exclusive of GST.",
  },
];

export type Plan = {
  name: string;
  summary: string;
  yearlyPrice: string;
  yearlyNote: string;
  monthlyPrice: string;
  monthlyNote: string;
  inspections: string;
  features: string[];
  frequency: string;
  recommended?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Basic Raksha",
    summary: "Bi-Monthly — 6 visits/year",
    yearlyPrice: "8,999",
    yearlyNote: "Save ₹2,989 · Exclusive of GST",
    monthlyPrice: "999",
    monthlyNote: "Billed quarterly at ₹2,997 · Exclusive of GST",
    inspections: "6",
    features: [
      "1 visit every 2 months",
      "GPS-tagged photos",
      "60-sec 360° boundary video",
      "Branded PDF report via WhatsApp & email",
    ],
    frequency: "One inspection approximately every two months",
  },
  {
    name: "Active Raksha",
    summary: "Monthly — 12 visits/year",
    yearlyPrice: "14,999",
    yearlyNote: "Save ₹4,189 · Exclusive of GST",
    monthlyPrice: "1,599",
    monthlyNote: "Cancel anytime · Exclusive of GST",
    inspections: "12",
    features: [
      "1 visit every month",
      "GPS photos & 60-sec 360° boundary video",
      "Quarterly IGRS EC & Bhu Bharati record checks",
      "1 Free 72-hour emergency visit/year",
      "Priority WhatsApp support",
    ],
    frequency: "One inspection approximately every month",
    recommended: true,
  },
  {
    name: "Premium Raksha",
    summary: "Fortnightly — 24 visits/year",
    yearlyPrice: "23,999",
    yearlyNote: "Save ₹5,989 · Exclusive of GST",
    monthlyPrice: "2,499",
    monthlyNote: "Cancel anytime · Exclusive of GST",
    inspections: "24",
    features: [
      "2 visits every month",
      "GPS photos & 60-sec 360° boundary video",
      "Quarterly IGRS EC & Bhu Bharati record checks",
      "2 Free 72-hour emergency visits/year",
      "Dedicated relationship manager",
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
    body: "Monthly or yearly billing, a clear inspection count and no surprise charges for third-party work.",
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
    a: "We provide land and property monitoring across Hyderabad and Telangana, subject to location and feasibility. Message us your village or mandal and we will confirm whether we can serve your property.",
  },
  {
    q: "How often will my property be inspected?",
    a: "Basic Raksha includes 6 physical visits a year (about every two months), Active Raksha 12 (about monthly) and Premium Raksha 24 (about twice a month).",
  },
  {
    q: "What inspection evidence do I receive?",
    a: "Every physical visit includes GPS-tagged photos with device coordinates, accuracy and timestamp, plus a 60-second unedited 360° boundary walkthrough video and a branded PDF report on WhatsApp and email.",
  },
  {
    q: "Do you check Bhu Bharati and IGRS records?",
    a: "Active Raksha and Premium Raksha include quarterly online IGRS Encumbrance Certificate and Bhu Bharati record checks. We flag changes for your review; an online record check is not a guarantee of clear title.",
  },
  {
    q: "Can I pay monthly or yearly?",
    a: "Yes. Yearly billing saves about 20%. Basic Raksha is ₹999/month billed quarterly at ₹2,997, Active Raksha is ₹1,599/month and Premium Raksha is ₹2,499/month. Annual prices are ₹8,999, ₹14,999 and ₹23,999 respectively, exclusive of GST.",
  },
  {
    q: "Can I try one inspection before subscribing?",
    a: "Yes. The One-Time Trial Inspection costs ₹1,999 and includes one complete physical visit, GPS photos, a 60-second 360° boundary video and a PDF report. Upgrade to any annual plan within 14 days and we credit 100% of the trial fee.",
  },
  {
    q: "Can you prevent encroachment?",
    a: "No service can guarantee that. We observe and photograph visible boundary changes, new construction, dumping or occupation signs and inform you within 24 hours of the visit, so you can act early.",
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
    a: "Contact us, share your property details, and after we discuss your requirements we confirm the plan, billing option, payment details and visit schedule. There is no app or portal to register on.",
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
    "Active and Premium: quarterly IGRS Encumbrance Certificate and Bhu Bharati record check results",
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
