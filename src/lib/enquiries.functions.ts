import { createServerFn } from "@tanstack/react-start";
import { enquirySchema } from "./enquiry-schema";

export const submitPropertyEnquiry = createServerFn({ method: "POST" })
  .inputValidator((input) => enquirySchema.parse(input))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("property_enquiries").insert({
      id,
      name: data.name,
      phone: data.phone,
      city_country: data.cityCountry,
      property_location: data.propertyLocation,
      property_type: data.propertyType,
      message: data.message,
      is_bot: data.trap.length > 0,
    });

    if (error) {
      return { ok: false as const, message: "We could not save your enquiry. Please try again or use the direct WhatsApp link." };
    }

    if (data.trap) return { ok: true as const, id };

    const { notifyOwner } = await import("@lovable.dev/email-js");
    await notifyOwner(
      {
        subject: "New Land Raksha property enquiry",
        text: `Name: ${data.name}\nPhone / WhatsApp: ${data.phone}\nCity / Country: ${data.cityCountry}\nProperty location / Mandal: ${data.propertyLocation}\nProperty type: ${data.propertyType}\n\n${data.message}`,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `property-enquiry-${id}` },
    );

    return { ok: true as const, id };
  });
