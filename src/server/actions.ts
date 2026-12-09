import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { Resend } from "resend";
const rateLimitCache = new Map<string, number>();
const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );
export const sendContactEmail = createServerFn({ method: "POST" })
  .validator((data: unknown) =>
    z
      .object({
        name: z.string().trim().min(1).max(100),
        email: z.string().trim().email().max(254),
        message: z.string().trim().min(10).max(5000),
        honeypot: z.string().max(0).optional(),
      })
      .parse(data),
  )
  .handler(async ({ data }) => {
    const now = Date.now();
    for (const [email, time] of rateLimitCache)
      if (now - time > 60000) rateLimitCache.delete(email);
    const email = data.email.toLowerCase();
    if (rateLimitCache.has(email))
      throw new Error("Please wait a minute before sending another message.");
    if (!process.env.RESEND_API_KEY)
      throw new Error("Email is temporarily unavailable. Please use the direct email link.");
    rateLimitCache.set(email, now);
    try {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const { error } = await resend.emails.send({
        from: process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
        to: ["chandanmahapatra2400@gmail.com"],
        replyTo: data.email,
        subject: `Portfolio message from ${data.name.replace(/[\r\n]/g, " ")}`,
        html: `<p><strong>Name:</strong> ${escapeHtml(data.name)}</p><p><strong>Email:</strong> ${escapeHtml(data.email)}</p><p style="white-space:pre-wrap">${escapeHtml(data.message)}</p>`,
      });
      if (error) throw new Error("Delivery failed. Please use the direct email link.");
      return { success: true };
    } catch {
      rateLimitCache.delete(email);
      throw new Error("Delivery failed. Please use the direct email link.");
    }
  });
