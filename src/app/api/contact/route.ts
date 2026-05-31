import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, service, message } = await req.json();

    await resend.emails.send({
      from:    "BDL Studio <onboarding@resend.dev>",
      to:      "bdlstudio03@gmail.com",
      subject: `📩 Nouveau message de ${name} — ${service || "Non précisé"}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0D1B2E; color: #ffffff; border-radius: 12px; overflow: hidden;">
          
          <!-- Header -->
          <div style="background: #F5A623; padding: 24px 32px;">
            <h1 style="margin: 0; color: #0D1B2E; font-size: 20px; font-weight: 800;">
              BDL STUDIO — Nouveau message
            </h1>
          </div>

          <!-- Body -->
          <div style="padding: 32px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.1); color: rgba(255,255,255,0.5); font-size: 13px; width: 120px;">Nom</td>
                <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.1); color: #ffffff; font-size: 14px; font-weight: 600;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.1); color: rgba(255,255,255,0.5); font-size: 13px;">Email</td>
                <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.1);">
                  <a href="mailto:${email}" style="color: #F5A623; font-size: 14px;">${email}</a>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.1); color: rgba(255,255,255,0.5); font-size: 13px;">Service</td>
                <td style="padding: 10px 0; border-bottom: 1px solid rgba(255,255,255,0.1); color: #F5A623; font-size: 14px; font-weight: 600;">${service || "Non précisé"}</td>
              </tr>
            </table>

            <!-- Message -->
            <div style="margin-top: 24px;">
              <p style="color: rgba(255,255,255,0.5); font-size: 13px; margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.1em;">Message</p>
              <div style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 16px;">
                <p style="color: #ffffff; font-size: 14px; line-height: 1.7; margin: 0;">${message}</p>
              </div>
            </div>

            <!-- Répondre -->
            <div style="margin-top: 28px; text-align: center;">
              <a href="mailto:${email}?subject=Re: Votre message à BDL Studio"
                style="display: inline-block; background: #F5A623; color: #0D1B2E; padding: 12px 28px;
                  border-radius: 8px; font-weight: 700; font-size: 14px; text-decoration: none;">
                Répondre à ${name}
              </a>
            </div>
          </div>

          <!-- Footer -->
          <div style="padding: 16px 32px; background: rgba(0,0,0,0.3); text-align: center;">
            <p style="color: rgba(255,255,255,0.3); font-size: 11px; margin: 0;">
              Message reçu via bdlstudio3.com · BDL Studio, Yaoundé, Cameroun
            </p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("Erreur Resend: - route.ts:74", error);
    return NextResponse.json(
      { success: false, error: "Erreur lors de l'envoi de l'email" },
      { status: 500 }
    );
  }
}