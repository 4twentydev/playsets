"use server";

import { revalidatePath } from "next/cache";
import { getDb } from "@/db";
import { quoteLeads } from "@/db/schema";
import { quoteSchema } from "@/lib/validators";
import { getResend } from "@/server/email";

export type QuoteFormState = {
  ok: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

export async function submitQuote(
  _prevState: QuoteFormState,
  formData: FormData,
): Promise<QuoteFormState> {
  const parsed = quoteSchema.safeParse(Object.fromEntries(formData));

  if (!parsed.success) {
    return {
      ok: false,
      message: "Please fix the highlighted fields.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const db = getDb();
    await db.insert(quoteLeads).values(parsed.data);

    if (process.env.RESEND_API_KEY && process.env.QUOTE_NOTIFICATION_EMAIL) {
      await getResend().emails.send({
        from: process.env.QUOTE_FROM_EMAIL ?? "quotes@milehighplaysets.com",
        to: process.env.QUOTE_NOTIFICATION_EMAIL,
        subject: `New yard fit quote: ${parsed.data.city}`,
        text: [
          `Name: ${parsed.data.name}`,
          `Email: ${parsed.data.email}`,
          `Phone: ${parsed.data.phone ?? "Not provided"}`,
          `City: ${parsed.data.city}`,
          `Service: ${parsed.data.service}`,
          `Yard type: ${parsed.data.yardType}`,
          "",
          parsed.data.message,
        ].join("\n"),
      });
    }

    revalidatePath("/admin/leads");

    return {
      ok: true,
      message:
        "Quote request received. We will review the yard fit and follow up soon.",
    };
  } catch (error) {
    console.error(error);

    return {
      ok: false,
      message:
        "Quote submission is not configured yet. Check server environment variables.",
    };
  }
}
