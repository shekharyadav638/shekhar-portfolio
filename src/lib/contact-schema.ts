import { z } from "zod";

/** Shared by the contact form (client) and /api/contact (server). */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please tell me your name")
    .max(100, "That name is a little long")
    .refine((v) => !/[\r\n]/.test(v), "Name can't contain line breaks"),
  email: z
    .string()
    .trim()
    .min(1, "I need an email to reply to")
    .max(254, "That email is too long")
    .pipe(z.email("That doesn't look like a valid email")),
  message: z
    .string()
    .trim()
    .min(10, "A few more words, please (10+ characters)")
    .max(5000, "Please keep it under 5000 characters"),
  /** Honeypot — real people never fill this in. */
  company: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
