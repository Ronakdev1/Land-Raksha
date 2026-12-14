# Land Raksha multi-page layout

## Navigation and layout
- Replace the desktop top navigation with a fixed 220px right-side menu containing the logo, six page links, a clear active-page indicator, “Protect My Property,” and WhatsApp.
- Keep a compact top bar below desktop size, with a hamburger button opening a right-side drawer.
- Offset page content and the global footer on desktop so the menu never covers them.
- Keep the existing TanStack routing system and make every menu/footer link scroll to the top after navigation.

## Page content
- **Home:** Hero and metrics, The Problem, Our Solution, Sample Inspection Report, and the bottom CTA only.
- **About Us:** Existing introduction and values, Who We Serve, Why Land Raksha, representative testimonials, and Founder’s Note & Credentials.
- **Our Services:** Five expanded service cards with deliverables and a request-service button for each, plus the visit checklist.
- **Protection Plans:** Existing plan cards, a comparison table for inspections, EC checks and support, then plan terms.
- **How It Works:** Six-step timeline, three-step Enquire/Register/Subscribe flow, and existing written promises.
- **Contact Us:** Property enquiry form with the requested fields, click-to-WhatsApp/call/email cards, working hours and office address.

## Enquiry form
- Use the selected delivery method; the working default is to validate the fields and open WhatsApp with the completed enquiry ready to send.

## Verification
- Test all six routes, active navigation, mobile drawer, footer links, scroll-to-top, service requests and the enquiry form.
- Check desktop and mobile layouts, run lint and the existing routing test, and confirm a clean build.
