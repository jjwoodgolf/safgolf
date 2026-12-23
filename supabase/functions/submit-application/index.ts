import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2.57.2";
import { z } from "https://deno.land/x/zod@v3.22.4/mod.ts";
import { buildApplicantConfirmation, buildApplicationAdminNotice, sendBrevoEmail } from "../_shared/notify.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};


const payloadSchema = z.object({}).passthrough();

const bodySchema = z.object({
  program: z.enum(["junior_golf", "veteran", "scholarship"]),
  applicant_name: z.string().min(1).max(200),
  applicant_email: z.string().email().max(320),
  applicant_phone: z.string().max(50).optional().default(""),
  payload: payloadSchema,
});

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });

  try {
    const parsed = bodySchema.safeParse(await req.json());
    if (!parsed.success) {
      return new Response(JSON.stringify({ error: parsed.error.flatten().fieldErrors }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const body = parsed.data;

    const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";

    const authHeader = req.headers.get("authorization") || "";
    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
      auth: { persistSession: false },
      global: { headers: authHeader ? { Authorization: authHeader } : undefined },
    });

    const { data: userData, error: userError } = await supabaseAdmin.auth.getUser();
    if (userError || !userData.user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const { error } = await supabaseAdmin.from("program_applications").insert({
      program: body.program,
      applicant_user_id: userData.user.id,
      applicant_name: body.applicant_name,
      applicant_email: body.applicant_email,
      applicant_phone: body.applicant_phone || null,
      payload: body.payload,
      status: "submitted",
    });

    if (error) throw error;

    const brevoApiKey = Deno.env.get("BREVO_API_KEY");
    if (brevoApiKey) {
      await Promise.allSettled([
        sendBrevoEmail(brevoApiKey, buildApplicantConfirmation(body), "submit-application:confirmation"),
        sendBrevoEmail(brevoApiKey, buildApplicationAdminNotice(body), "submit-application:admin"),
      ]);
    } else {
      console.warn("BREVO_API_KEY not configured, skipping application emails");
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[submit-application]", msg);
    return new Response(JSON.stringify({ error: msg }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
