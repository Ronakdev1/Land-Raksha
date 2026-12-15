import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { submitPropertyEnquiry } from "../lib/enquiries.functions";
import { enquirySchema, propertyTypes, type PropertyEnquiryInput } from "../lib/enquiry-schema";
import { whatsappMessageHref } from "../lib/site";

const fieldClass = "mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-forest focus:ring-2 focus:ring-ring/20";

function whatsappMessage(data: PropertyEnquiryInput) {
  return [
    "Hello Land Raksha, I would like to enquire about property monitoring.",
    "",
    `Name: ${data.name}`,
    `Phone / WhatsApp: ${data.phone}`,
    `City / Country: ${data.cityCountry}`,
    `Property location / Mandal: ${data.propertyLocation}`,
    `Property type: ${data.propertyType}`,
    `Message: ${data.message}`,
  ].join("\n");
}

export function PropertyEnquiryForm({ plan }: { plan?: string | undefined }) {
  const submitEnquiry = useServerFn(submitPropertyEnquiry);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [sentHref, setSentHref] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const parsed = enquirySchema.safeParse({
      name: values.get("name"),
      phone: values.get("phone"),
      cityCountry: values.get("cityCountry"),
      propertyLocation: values.get("propertyLocation"),
      propertyType: values.get("propertyType"),
      message: values.get("message"),
      trap: values.get("trap") ?? "",
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the enquiry details.");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      const result = await submitEnquiry({ data: parsed.data });
      if (!result.ok) {
        setError(result.message);
        return;
      }
      window.__lovableEvents?.track?.("project.cta_clicked", { cta: "enquire" });
      form.reset();
      const href = whatsappMessageHref(whatsappMessage(parsed.data));
      setSentHref(href);
      window.location.assign(href);
    } catch {
      setError("We could not save your enquiry. Please try again or use the direct WhatsApp link.");
    } finally {
      setSubmitting(false);
    }
  }

  if (sentHref) {
    return (
      <div role="status" className="rounded-3xl border border-border bg-card p-7 md:p-9">
        <CheckCircle2 aria-hidden="true" className="h-8 w-8 text-forest" />
        <h2 className="mt-4 font-serif text-2xl">Thank you — your enquiry has been received.</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          WhatsApp is opening with your details filled in — just tap send. If it did not open, use the button below.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={sentHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-deep px-6 py-3 text-sm font-semibold text-deep-foreground hover:bg-deep/90">
            <Send aria-hidden="true" className="h-4 w-4" />
            Send details on WhatsApp
          </a>
          <button type="button" onClick={() => setSentHref("")} className="rounded-full border border-border px-6 py-3 text-sm font-semibold hover:bg-secondary">
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-border bg-card p-7 md:p-9" noValidate>
      <div>
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-gold">Property enquiry</p>
        <h2 className="mt-3 font-serif text-2xl">Tell us about your property.</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Your details are kept private and seen only by our team. You will see a confirmation once your enquiry is received.
        </p>
        {plan ? (
          <p className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-gold/40 bg-secondary px-4 py-2 text-sm font-medium">
            <span className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-gold">Selected plan</span>
            {plan}
          </p>
        ) : null}
      </div>
      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">
          Name
          <input name="name" type="text" autoComplete="name" maxLength={100} required className={fieldClass} placeholder="Your full name" />
        </label>
        <label className="text-sm font-medium">
          Phone / WhatsApp
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={30}
            required
            className={fieldClass}
            placeholder="+44 7700 900077 or +91 98765 43210"
          />
          <span className="mt-2 block text-xs text-muted-foreground">Include country code (e.g., +1, +44, +971, +91)</span>
        </label>
        <label className="text-sm font-medium">
          City / Country
          <input name="cityCountry" type="text" autoComplete="country-name" maxLength={120} required className={fieldClass} placeholder="Dubai, UAE" />
        </label>
        <label className="text-sm font-medium">
          Property Location / Mandal
          <input name="propertyLocation" type="text" maxLength={200} required className={fieldClass} placeholder="Shadnagar" />
        </label>
        <label className="text-sm font-medium sm:col-span-2">
          Property Type
          <select name="propertyType" required defaultValue="" className={fieldClass}>
            <option value="" disabled>Choose a property type</option>
            {propertyTypes.map((type) => <option key={type} value={type}>{type}</option>)}
          </select>
        </label>
        <label className="text-sm font-medium sm:col-span-2">
          Message
          <textarea
            name="message"
            rows={5}
            maxLength={1500}
            required
            defaultValue={plan ? `I would like to enquire about the ${plan} plan.` : ""}
            className={fieldClass}
            placeholder="Share the survey number if available, and tell us what you need help with."
          />
        </label>
      </div>
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this field empty
          <input name="trap" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {error ? <p role="alert" className="mt-5 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</p> : null}
      <button
        type="submit"
        disabled={submitting}
        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-deep px-6 py-3 text-sm font-semibold text-deep-foreground transition-colors hover:bg-deep/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <Send aria-hidden="true" className="h-4 w-4" />
        {submitting ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
