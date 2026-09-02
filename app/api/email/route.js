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
      <div style="font-family: 'Segoe UI', Helvetica, Arial, sans-serif; background-color: #f4f4f5; padding: 40px 20px;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 32px; border-radius: 8px; border: 1px solid #e4e4e7;">
          
          <h2 style="color: #09090b; font-size: 20px; font-weight: 700; margin-top: 0; margin-bottom: 24px; padding-bottom: 12px; border-bottom: 1px solid #f4f4f5;">
            Contact depuis SkyDev
          </h2>

          <div style="margin-bottom: 24px; line-height: 1.6;">
            <p style="margin: 0 0 8px 0; color: #52525b; font-size: 14px;">
              <strong style="color: #09090b;">Nom / Entreprise :</strong> ${name || "Non renseigné"}
            </p>
            <p style="margin: 0 0 8px 0; color: #52525b; font-size: 14px;">
              <strong style="color: #09090b;">Email :</strong> 
              <a href="mailto:${email}" style="color: #2563eb; text-decoration: none;">${email}</a>
            </p>
            <p style="margin: 0; color: #52525b; font-size: 14px;">
              <strong style="color: #09090b;">Téléphone :</strong> 
              <a href="tel:${fullPhone}" style="color: #2563eb; text-decoration: none;">${fullPhone || "Non renseigné"}</a>
            </p>
          </div>

          <div style="background-color: #f8fafc; padding: 20px; border-radius: 6px; border: 1px solid #f1f5f9;">
            <p style="margin: 0 0 8px 0; color: #09090b; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em;">
              Description du projet & Impact attendu :
            </p>
            <p style="margin: 0; color: #334155; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${description || "Aucune description fournie."}</p>
          </div>

          <p style="margin-top: 32px; margin-bottom: 0; font-size: 11px; color: #a1a1aa; text-align: center;">
            Message reçu via le formulaire de votre portfolio.
          </p>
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