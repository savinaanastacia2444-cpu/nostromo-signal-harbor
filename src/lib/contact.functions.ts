import { createServerFn } from "@tanstack/react-start";
import { contactSchema } from "./contact-schema";
export const sendContact = createServerFn({ method: "POST" })
  .inputValidator((input) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { website: _website, ...submission } = data;
    const { error } = await supabaseAdmin
      .from("contact_submissions")
      .upsert(submission, { onConflict: "request_key", ignoreDuplicates: true });
    if (error) throw new Error("Не удалось сохранить запрос. Попробуйте ещё раз.");
    return { success: true };
  });
