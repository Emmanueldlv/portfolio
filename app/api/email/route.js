import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function stripLineBreaks(value) {
  return String(value ?? "").replace(/[\r\n]+/g, " ").trim();
}

export async function POST(req) {
  try {
    const emailUser = process.env.EMAIL_USER?.trim();
    const emailPass = process.env.EMAIL_PASS?.replace(/\s+/g, "");
    const emailTo = process.env.EMAIL_TO?.trim() || emailUser;

    if (!emailUser || !emailPass) {
      console.error("Configuration EMAIL_USER ou EMAIL_PASS manquante.");
      return NextResponse.json(
        { message: "Configuration email manquante côté serveur." },
        { status: 500 }
      );
    }

    const body = await req.json();

    // Extraire exactement les clés envoyées par ton frontend
    const name = stripLineBreaks(body?.name);
    const email = stripLineBreaks(body?.email);
    const fullPhone = stripLineBreaks(body?.fullPhone);
    const description = String(body?.description ?? "").trim();

    if (!name || !email || !description) {
      return NextResponse.json(
        { message: "Veuillez remplir tous les champs obligatoires." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { message: "Adresse email invalide." },
        { status: 400 }
      );
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safePhone = escapeHtml(fullPhone);
    const safeDescription = escapeHtml(description);

    // 1. Configuration du transporteur Nodemailer (Gmail)
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: emailUser,
        pass: emailPass,
      },
    });

    // 2. Modèle d'email HTML stylisé
    const emailHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; padding: 40px 16px; margin: 0;">
      <div style="max-width: 580px; margin: 0 auto; background-color: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);">
        
        <!-- En-tête -->
        <div style="padding: 28px 32px 20px 32px; border-bottom: 1px solid #f1f5f9;">
          <span style="display: inline-block; background-color: #eff6ff; color: #2563eb; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; padding: 4px 10px; border-radius: 9999px; margin-bottom: 12px;">
            LLED_DEV • Portfolio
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
                ${safeName || "Non renseigné"}
              </td>
            </tr>
            <tr>
              <td style="padding-bottom: 12px; vertical-align: top; width: 130px; color: #64748b; font-size: 13px; font-weight: 600;">
                Email
              </td>
              <td style="padding-bottom: 12px; vertical-align: top; font-size: 14px;">
                <a href="mailto:${safeEmail}" style="color: #2563eb; text-decoration: none; font-weight: 500;">${safeEmail}</a>
              </td>
            </tr>
            <tr>
              <td style="vertical-align: top; width: 130px; color: #64748b; font-size: 13px; font-weight: 600;">
                Téléphone
              </td>
              <td style="vertical-align: top; font-size: 14px;">
                ${safePhone ? `<a href="tel:${safePhone}" style="color: #2563eb; text-decoration: none; font-weight: 500;">${safePhone}</a>` : '<span style="color: #94a3b8;">Non renseigné</span>'}
              </td>
            </tr>
          </table>

          <!-- Description du projet -->
          <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 20px;">
            <p style="margin: 0 0 10px 0; color: #475569; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em;">
              Description du projet & Impact attendu
            </p>
            <p style="margin: 0; color: #1e293b; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${safeDescription || "Aucune description fournie."}</p>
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
      from: emailUser,
      to: emailTo, // Tu reçois le mail sur ton adresse
      replyTo: email, // En cliquant sur "Répondre", tu réponds directement au client
      subject: `Contact depuis LLED_DEV : ${name}`,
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
    const isAuthError =
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "EAUTH";
    return NextResponse.json(
      {
        message: isAuthError
          ? "Authentification Gmail refusée : vérifiez EMAIL_USER et le mot de passe d'application dans .env.local."
          : "Erreur lors de l'envoi de l'email",
      },
      { status: 500 }
    );
  }
}