import { z } from "zod";

export const propertyTypes = ["Open plot", "Agricultural land", "Independent house", "Villa", "Other"] as const;

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100, "Keep your name under 100 characters."),
  phone: z
    .string()
    .trim()
    .min(7, "Enter your phone or WhatsApp number.")
    .max(30, "Keep your phone number under 30 characters.")
    .regex(/^[+0-9()\s-]+$/, "Use only numbers, spaces, brackets, + or - in your phone number."),
  cityCountry: z.string().trim().min(2, "Enter your city and country.").max(120, "Keep city and country under 120 characters."),
  propertyLocation: z
    .string()
    .trim()
    .min(2, "Enter the property location or mandal.")
    .max(200, "Keep the property location under 200 characters."),
  propertyType: z.enum(propertyTypes, "Choose a property type."),
  message: z.string().trim().min(10, "Tell us a little more about the property.").max(1500, "Keep your message under 1,500 characters."),
  trap: z.string().max(200),
});

export type PropertyEnquiryInput = z.infer<typeof enquirySchema>;
