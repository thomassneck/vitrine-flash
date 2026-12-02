import { NextResponse } from "next/server";
import { Resend } from "resend";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

// Utilitaire pour transformer "Boutique Démo" en "boutique-demo"
function genererSlug(nom) {
  return nom
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function POST(request) {
  try {
    const { nomBoutique, ville, telephone, email, offreChoisie } = await request.json();

    if (!nomBoutique?.trim() || !telephone?.trim() || !email?.trim()) {
      return NextResponse.json(
        { error: "Merci de renseigner le nom de votre boutique, votre e-mail et votre téléphone." },
        { status: 400 }
      );
    }

    // 1. Nettoyage et vérification stricte du mobile (06 ou 07 + 10 chiffres)
    const telNettoye = telephone.toString().replace(/[\s.-]/g, "");
    const regexMobileFr = /^0[67]\d{8}$/;

    if (!regexMobileFr.test(telNettoye)) {
      return NextResponse.json(
        { error: "Le numéro professionnel doit être un mobile valide commençant par 06 ou 07 (10 chiffres)." },
        { status: 400 }
      );
    }

    // Conversion automatique en format international (+336... / +337...) pour SMS & WhatsApp
    const telInternational = "+33" + telNettoye.substring(1);

    const emailPropre = email.trim().toLowerCase();
    const nomPropre = nomBoutique.trim();

    // 1. Générer un slug unique dans Supabase
    let slugBase = genererSlug(nomPropre) || "ma-boutique";
    let slugFinal = slugBase;

    const { data: existant } = await supabaseAdmin
      .from("boutiques")
      .select("id")
      .eq("slug", slugBase)
      .maybeSingle();

    if (existant) {
      slugFinal = `${slugBase}-${Math.floor(100 + Math.random() * 900)}`;
    }

    // 2. Générer un code secret Responsable simple (ex: FLASH-482)
    const codeAdmin = `FLASH-${Math.floor(100 + Math.random() * 900)}`;

    // 3. Créer automatiquement la boutique dans Supabase
    const { data: nouvelleBoutique, error: insertError } = await supabaseAdmin
      .from("boutiques")
      .insert({
        nom: nomPropre,
        slug: slugFinal,
        telephone_pro: telInternational,
        email: emailPropre,
        mot_de_passe_admin: codeAdmin,
        max_articles_par_client: 2,
        heure_fermeture_soir: "18h30",
        jours_fermeture: [0, 1],
      })
      .select()
      .single();

    if (insertError) {
      console.error("❌ Erreur création boutique Supabase :", insertError);
      return NextResponse.json(
        { error: "Impossible de créer la boutique. Vérifiez si cet e-mail n'est pas déjà utilisé." },
        { status: 500 }
      );
    }

    // 4. Construction des URLs de la boutique et du QR Code
    const domaine = process.env.NEXT_PUBLIC_SITE_URL || "https://www.proxi-saas.fr";
    const urlVitrine = `${domaine}/${slugFinal}`;
    const urlAdmin = `${domaine}/${slugFinal}/admin`;
    const urlAffiche = `${domaine}/${slugFinal}/affiche`;
    const urlQrCodeImg = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&margin=10&data=${encodeURIComponent(
      urlVitrine
    )}`;

    // 5. Envoi des e-mails via Resend
    if (process.env.RESEND_API_KEY) {
      const resend = new Resend(process.env.RESEND_API_KEY);
      const emailAdmin = process.env.EMAIL_CONTACT_ADMIN || "contact@proxi-saas.fr";

      // MAIL A : Kit de démarrage immédiat envoyé au commerçant
      const { error: errorCommercant } = await resend.emails.send({
        from: "VitrineFlash <notifications@proxi-saas.fr>",
        to: [emailPropre],
        subject: `⚡ Votre vitrine connectée "${nomPropre}" et votre QR Code sont prêts !`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 560px; margin: auto; padding: 24px; color: #18181b; border: 1px solid #e4e4e7; border-radius: 16px;">
            <p style="font-size: 12px; font-weight: 800; color: #d97706; text-transform: uppercase; letter-spacing: 0.05em; margin: 0 0 8px;">
              Essai gratuit 30 jours activé
            </p>
            <h1 style="font-size: 22px; margin: 0 0 16px; color: #09090b;">
              Bienvenue sur VitrineFlash, ${nomPropre} ! 🎉
            </h1>
            <p style="font-size: 14px; line-height: 1.6; color: #3f3f46;">
              Votre vitrine connectée est opérationnelle dès maintenant. Voici votre QR Code personnalisé prêt à être scanné par vos passants et vos abonnés Instagram :
            </p>

            <div style="text-align: center; background: #fafafa; border: 1px solid #e4e4e7; border-radius: 14px; padding: 20px; margin: 20px 0;">
              <img src="${urlQrCodeImg}" alt="QR Code Vitrine ${nomPropre}" width="200" height="200" style="display: block; margin: 0 auto 14px; border-radius: 8px;" />
              <a href="${urlAffiche}" style="display: inline-block; background-color: #f59e0b; color: #09090b; font-weight: 800; font-size: 13px; padding: 12px 20px; border-radius: 10px; text-decoration: none;">
                🖨️ Télécharger / Imprimer mon affiche A4 vitrine
              </a>
            </div>

            <div style="background: #f4f4f5; border-radius: 12px; padding: 16px; margin-bottom: 20px; font-size: 13px; line-height: 1.8;">
              <p style="margin: 0;"><strong>🌐 Lien de votre vitrine publique :</strong> <a href="${urlVitrine}" style="color: #d97706;">${urlVitrine}</a></p>
              <p style="margin: 0;"><strong>📱 Votre espace Responsable (Admin) :</strong> <a href="${urlAdmin}" style="color: #d97706;">${urlAdmin}</a></p>
              <p style="margin: 0;"><strong>🔑 Votre code secret Responsable :</strong> <code style="background: #ffffff; padding: 2px 6px; border-radius: 4px; font-weight: bold;">${codeAdmin}</code></p>
            </div>

            <p style="font-size: 13px; color: #52525b; line-height: 1.5;">
              <strong>Comment démarrer en 1 minute :</strong><br/>
              1. Ouvrez votre <strong>Espace Responsable</strong> depuis votre smartphone.<br/>
              2. Ajoutez vos 3 premières pièces en photo.<br/>
              3. Imprimez votre affiche QR code et posez-la en vitrine.
            </p>
          </div>
        `,
      });

      if (errorCommercant) {
        console.error("❌ Erreur envoi mail commerçant :", errorCommercant);
      }

      // MAIL B : Notification pour toi (admin proxi-saas.fr)
      await resend.emails.send({
        from: "VitrineFlash <notifications@proxi-saas.fr>",
        to: [emailAdmin],
        subject: `🚀 Nouvelle boutique créée automatiquement : ${nomPropre} (${ville || "Ville NC"})`,
        html: `
          <div style="font-family: sans-serif; max-width: 520px; padding: 20px; color: #18181b;">
            <h2 style="color: #d97706;">Nouvelle vitrine créée en essai gratuit ⚡</h2>
            <ul style="line-height: 1.8;">
              <li><strong>Boutique :</strong> ${nomPropre} (slug : <code>/${slugFinal}</code>)</li>
              <li><strong>Ville :</strong> ${ville || "Non précisée"}</li>
              <li><strong>E-mail :</strong> <a href="mailto:${emailPropre}">${emailPropre}</a></li>
              <li><strong>Téléphone :</strong> <a href="tel:${telNettoye}">${telNettoye}</a></li>
              <li><strong>Code secret généré :</strong> ${codeAdmin}</li>
              <li><strong>Offre visée :</strong> ${offreChoisie || "Essai gratuit 30 jours"}</li>
            </ul>
            <p>
              👉 <a href="${urlVitrine}">Voir sa vitrine</a> • <a href="${urlAffiche}">Voir son affiche QR Code</a>
            </p>
          </div>
        `,
      });
    }

    return NextResponse.json({
      success: true,
      slug: slugFinal,
      urlVitrine,
      urlAdmin,
      urlAffiche,
      codeAdmin,
    });
  } catch (err) {
    console.error("Erreur API inscription-essai:", err);
    return NextResponse.json(
      { error: "Une erreur est survenue lors de la création de votre vitrine." },
      { status: 500 }
    );
  }
}