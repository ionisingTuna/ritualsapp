
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface VerificationEmailRequest {
  email: string;
  verification_link: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { email, verification_link }: VerificationEmailRequest = await req.json();

    if (!email || !verification_link) {
      return new Response(
        JSON.stringify({ error: "Email and verification link are required" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Send email using Resend
    const emailResponse = await resend.emails.send({
      from: "Ritual Grid <onboarding@resend.dev>",
      to: [email],
      subject: "Verify your email for Ritual Grid",
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="margin-top: 32px; margin-bottom: 32px;">Verify your email</h1>
          <p style="margin-bottom: 24px;">Click the link below to verify your email address and complete your registration:</p>
          <a 
            href="${verification_link}" 
            style="display: inline-block; background-color: black; color: white; padding: 16px 24px; text-decoration: none; text-transform: uppercase; font-size: 14px;">
            Verify Email
          </a>
          <p style="margin-top: 32px; color: #666; font-size: 14px;">
            If you didn't request this email, you can safely ignore it.
          </p>
        </div>
      `,
    });

    console.log("Email sent successfully:", emailResponse);

    return new Response(JSON.stringify(emailResponse), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error sending verification email:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
};

serve(handler);
