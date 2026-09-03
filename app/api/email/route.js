import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const body = await req.json();

    // Extraire exactement les clés envoyées par ton frontend
    const { name, email, fullPhone, description } = body;

    // 1. Configuration du transporteur Nodemailer (Gmail)
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // 2. Modèle d'email HTML stylisé
    const emailHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; padding: 40px 16px; margin: 0;">
      <div style="max-width: 580px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);">
        
        <!-- En-tête -->
        <div style="padding: 28px 32px 20px 32px; border-bottom: 1px solid #f1f5f9;">
          <span style="display: inline-block; background-color: #eff6ff; color: #2563eb; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; padding: 4px 10px; border-radius: 9999px; margin-bottom: 12px;">
            SkyDev • Portfolio
          </span>
          <h2 style="color: #0f172a; font-size: 20px; font-weight: 700; margin: 0; line-height: 1.3;">
            Nouveau message de contact
          </h2>
        </div>

        <!-- Contenu principal -->
        <div style="padding: 28px 32px;">
          
          <!-- Infos Expediteur -->
          <table border="0" cellpadding="0" cellspacing="0" width="100%" style="margin-bottom: 24px;">
            <tr>
              <td style="padding-bottom: 12px; vertical-align: top; width: 130px; color: #64748b; font-size: 13px; font-weight: 600;">
                Nom / Entreprise
              </td>
              <td style="padding-bottom: 12px; vertical-align: top; color: #0f172a; font-size: 14px; font-weight: 500;">
                ${name || "Non renseigné"}
              </td>
            </tr>
            <tr>
              <td style="padding-bottom: 12px; vertical-align: top; width: 130px; color: #64748b; font-size: 13px; font-weight: 600;">
                Email
              </td>
              <td style="padding-bottom: 12px; vertical-align: top; font-size: 14px;">
                <a href="mailto:${email}" style="color: #2563eb; text-decoration: none; font-weight: 500;">${email}</a>
              </td>
            </tr>
            <tr>
              <td style="vertical-align: top; width: 130px; color: #64748b; font-size: 13px; font-weight: 600;">
                Téléphone
              </td>
              <td style="vertical-align: top; font-size: 14px;">
                ${fullPhone ? `<a href="tel:${fullPhone}" style="color: #2563eb; text-decoration: none; font-weight: 500;">${fullPhone}</a>` : '<span style="color: #94a3b8;">Non renseigné</span>'}
              </td>
            </tr>
          </table>

          <!-- Description du projet -->
          <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px;">
            <p style="margin: 0 0 10px 0; color: #475569; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em;">
              Description du projet & Impact attendu
            </p>
            <p style="margin: 0; color: #1e293b; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${description || "Aucune description fournie."}</p>
          </div>

        </div>

        <!-- Pied de page -->
        <div style="background-color: #f8fafc; padding: 16px 32px; border-top: 1px solid #f1f5f9; text-align: center;">
          <p style="margin: 0; font-size: 12px; color: #94a3b8;">
            Ce message a été envoyé depuis le formulaire de contact de votre site web.
          </p>
        </div>

      </div>
    </div>
    `;

    // 3. Configuration de l'email
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER, // Tu reçois le mail sur ton adresse
      replyTo: email, // En cliquant sur "Répondre", tu réponds directement au client
      subject: ` Contact depuis SkyDev : ${name}`,
      text: `Nom: ${name}\nEmail: ${email}\nTéléphone: ${fullPhone}\n\nDescription:\n${description}`,
      html: emailHtml,
    };

    // 4. Envoi
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: "Email envoyé avec succès" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Erreur d'envoi d'email:", error);
    return NextResponse.json(
      { message: "Erreur lors de l'envoi de l'email" },
      { status: 500 }
    );
  }
}