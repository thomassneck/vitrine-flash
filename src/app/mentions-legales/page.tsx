import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mentions légales & Politique de confidentialité (RGPD) | VitrineFlash",
  description:
    "Mentions légales obligatoires (LCEN), politique de protection des données personnelles (RGPD) et gestion des cookies de la plateforme VitrineFlash.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function MentionsLegalesPage() {
  return (
    <div className="relative min-h-screen w-full bg-[#070709] text-zinc-200 font-sans selection:bg-amber-400 selection:text-black overflow-x-clip">
      {/* HALO LUMINEUX D'ARRIÈRE-PLAN */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-amber-500/10 via-orange-500/5 to-transparent blur-[130px] rounded-full" />
      </div>

      {/* HEADER SIMPLIFIÉ */}
      <header className="sticky top-4 z-40 max-w-4xl mx-auto px-4 pt-2">
        <nav className="bg-zinc-900/80 backdrop-blur-xl border border-white/10 rounded-2xl px-4 sm:px-6 py-3.5 flex items-center justify-between shadow-2xl">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-black font-black text-sm shadow-lg shadow-amber-500/20">
              ⚡
            </div>
            <span className="font-black text-base sm:text-lg tracking-tight text-white">
              Vitrine<span className="text-amber-400">Flash</span>
            </span>
          </Link>

          <Link
            href="/"
            className="text-xs font-bold text-zinc-300 hover:text-amber-400 transition flex items-center gap-1.5 bg-white/5 hover:bg-white/10 px-3.5 py-2 rounded-xl border border-white/10"
          >
            <span>←</span> Retour à l'accueil
          </Link>
        </nav>
      </header>

      {/* CONTENU PRINCIPAL */}
      <main className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pt-12 pb-24 space-y-12">
        {/* EN-TÊTE DE PAGE */}
        <div className="border-b border-white/10 pb-8">
          <span className="inline-block text-[11px] font-black uppercase tracking-wider text-amber-400 bg-amber-400/10 border border-amber-400/20 px-3 py-1 rounded-full mb-3">
            Conformité LCEN & RGPD
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Mentions légales & Politique de confidentialité
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 mt-2">
            Dernière mise à jour : Novembre 2026 — Site édité sur{" "}
            <span className="text-zinc-200 font-medium">https://www.proxi-saas.fr</span>
          </p>
        </div>

        {/* SECTION 1 : MENTIONS LÉGALES */}
        <section className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
            <span className="text-amber-400">1.</span> Mentions légales (Loi LCEN)
          </h2>

          <div className="bg-zinc-900/60 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 text-sm leading-relaxed text-zinc-300">
            <div>
              <h3 className="text-base font-bold text-white mb-2">Éditeur du site et de l'application</h3>
              <p className="mb-3">
                Conformément aux dispositions de l'article 6-III de la loi n° 2004-575 du 21 juin 2004
                pour la Confiance dans l'Économie Numérique (LCEN), il est précisé aux utilisateurs du
                site <strong className="text-white">www.proxi-saas.fr</strong> l'identité de l'éditeur :
              </p>
              <ul className="space-y-1.5 bg-black/40 border border-amber-400/30 rounded-2xl p-4 text-xs sm:text-sm">
                <li>
                  <strong className="text-amber-400">Nom commercial :</strong> VitrineFlash
                </li>
                <li>
                  <strong className="text-amber-400">Statut & Identité :</strong> Thomas SNECK — Entrepreneur Individuel
                </li>
                <li>
                  <strong className="text-amber-400">Numéro SIRET :</strong> [Votre numéro SIRET à 14 chiffres]
                </li>
                <li>
                  <strong className="text-amber-400">Adresse professionnelle :</strong> 105 impasse de la fruitière, 74500 Reyvroz, France
                </li>
                <li>
                  <strong className="text-amber-400">Contact :</strong>{" "}
                  <a href="mailto:contact@proxi-saas.fr" className="underline hover:text-amber-400">
                    contact@proxi-saas.fr
                  </a>{" "}
                  | Tél. : 06.19.99.64.39
                </li>
                <li>
                  <strong className="text-amber-400">Directeur de la publication :</strong> [Prénom NOM]
                </li>
              </ul>
            </div>

            <div className="border-t border-white/10 pt-5">
              <h3 className="text-base font-bold text-white mb-2">Hébergement technique</h3>
              <ul className="space-y-2 text-xs sm:text-sm text-zinc-300">
                <li>
                  <strong className="text-white">Hébergement de l'application web (Front-end & API) :</strong>{" "}
                  Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (
                  <a
                    href="https://vercel.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-amber-400"
                  >
                    vercel.com
                  </a>
                  ).
                </li>
                <li>
                  <strong className="text-white">Hébergement de la base de données et des visuels :</strong>{" "}
                  Supabase Inc., 970 Toa Payoh North #07-04, Singapour 318992 — Infrastructure cloud sécurisée (région Europe / AWS).
                </li>
              </ul>
            </div>

            <div className="border-t border-white/10 pt-5">
              <h3 className="text-base font-bold text-white mb-2">Propriété intellectuelle</h3>
              <p className="text-xs sm:text-sm text-zinc-400">
                L'ensemble de la structure du site, du code source, de l'interface graphique et de la marque{" "}
                <strong className="text-zinc-200">VitrineFlash</strong> est protégé par le droit de la propriété intellectuelle.
                Les photographies et descriptions d'articles publiées sur les vitrines dédiées demeurent la propriété
                exclusive des boutiques clientes respectives.
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 2 : POLITIQUE DE CONFIDENTIALITÉ (RGPD) */}
        <section className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
            <span className="text-amber-400">2.</span> Politique de confidentialité (RGPD)
          </h2>

          <div className="bg-zinc-900/60 border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6 text-xs sm:text-sm leading-relaxed text-zinc-300">
            <div>
              <h3 className="text-base font-bold text-white mb-2">
                2.1. Statut de Responsable de traitement et de Sous-traitant
              </h3>
              <p className="mb-2">
                Dans le cadre du Règlement Général sur la Protection des Données (UE 2016/679 — RGPD), les rôles sont répartis comme suit :
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-zinc-300">
                <li>
                  <strong className="text-white">Pour les commerçants inscrits sur VitrineFlash :</strong> L'éditeur de VitrineFlash agit en qualité de{" "}
                  <strong className="text-amber-400">Responsable de traitement</strong> pour la gestion des demandes de démonstration, la création des espaces boutiques et la facturation des abonnements.
                </li>
                <li>
                  <strong className="text-white">Pour les clients finaux (passants effectuant une réservation en vitrine) :</strong> Chaque boutique partenaire demeure{" "}
                  <strong className="text-amber-400">Responsable de traitement</strong> des réservations effectuées sur sa vitrine. VitrineFlash agit exclusivement en qualité de{" "}
                  <strong className="text-white">Sous-traitant technique</strong> (art. 28 du RGPD) pour le compte de la boutique.
                </li>
              </ul>
            </div>

            <div className="border-t border-white/10 pt-5">
              <h3 className="text-base font-bold text-white mb-2">
                2.2. Données collectées, finalités et bases légales
              </h3>
              <div className="grid sm:grid-cols-2 gap-4 mt-3">
                <div className="bg-black/30 border border-white/10 rounded-2xl p-4 space-y-2">
                  <span className="text-[11px] font-black uppercase text-amber-400">Côté Commerçants (B2B)</span>
                  <p className="text-xs text-zinc-300">
                    <strong>Données :</strong> Nom de la boutique, ville, numéro de téléphone professionnel, adresse e-mail.
                  </p>
                  <p className="text-xs text-zinc-300">
                    <strong>Finalité :</strong> Ouverture de la période d'essai, support technique, notifications de réservation et gestion de l'abonnement.
                  </p>
                  <p className="text-xs text-zinc-400">
                    <strong>Base légale :</strong> Exécution du contrat ou de mesures précontractuelles (art. 6.1.b RGPD).
                  </p>
                </div>

                <div className="bg-black/30 border border-white/10 rounded-2xl p-4 space-y-2">
                  <span className="text-[11px] font-black uppercase text-emerald-400">Côté Clients Finaux (Réservations)</span>
                  <p className="text-xs text-zinc-300">
                    <strong>Données :</strong> Prénom, numéro de téléphone mobile, horodatage de réservation et compteur de réservations non honorées (« no-shows »).
                  </p>
                  <p className="text-xs text-zinc-300">
                    <strong>Finalité :</strong> Blocage temporaire d'un article en boutique, alerte de disponibilité (liste d'attente) et prévention des réservations abusives.
                  </p>
                  <p className="text-xs text-zinc-400">
                    <strong>Base légale :</strong> Exécution de la réservation demandée (art. 6.1.b) et intérêt légitime de la boutique contre les abus (art. 6.1.f RGPD).
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-white/10 pt-5">
              <h3 className="text-base font-bold text-white mb-2">2.3. Durée de conservation des données</h3>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong className="text-white">Comptes commerçants :</strong> Pendant toute la durée de la relation commerciale, puis archivage légal de 10 ans pour les pièces comptables le cas échéant.
                </li>
                <li>
                  <strong className="text-white">Réservations des clients finaux :</strong> Les données de réservation sont conservées uniquement le temps nécessaire au suivi de la mise de côté en boutique et supprimées ou anonymisées sous <strong className="text-white">30 jours</strong> après clôture (sauf maintien nécessaire sur la liste de prévention des abus paramétrée par le commerçant).
                </li>
              </ul>
            </div>

            <div className="border-t border-white/10 pt-5">
              <h3 className="text-base font-bold text-white mb-2">2.4. Destinataires et sous-traitants techniques</h3>
              <p className="mb-2">
                Les données ne sont jamais vendues ni cédées à des tiers à des fins publicitaires. Elles transitent uniquement auprès des prestataires techniques nécessaires au fonctionnement du service :
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong className="text-white">Supabase :</strong> Stockage sécurisé des bases de données et des photos.</li>
                <li><strong className="text-white">Vercel :</strong> Hébergement et exécution applicative.</li>
                <li><strong className="text-white">Resend :</strong> Acheminement des notifications transactionnelles par e-mail.</li>
              </ul>
              <p className="text-xs text-zinc-400 mt-2">
                Les transferts éventuels de données vers les États-Unis (Vercel, Resend) sont encadrés par le cadre de protection des données UE-États-Unis (<em>Data Privacy Framework</em>) ou par les Clauses Contractuelles Types (CCT) adoptées par la Commission européenne.
              </p>
            </div>

            <div className="border-t border-white/10 pt-5">
              <h3 className="text-base font-bold text-white mb-2">2.5. Vos droits (Accès, rectification, suppression)</h3>
              <p>
                Conformément au RGPD et à la loi Informatique et Libertés, vous disposez d'un droit d'accès, de rectification, d'effacement (« droit à l'oubli »), de limitation et d'opposition au traitement de vos données.
              </p>
              <p className="mt-2">
                Pour exercer vos droits, adressez votre demande par e-mail à{" "}
                <a href="mailto:contact@proxi-saas.fr" className="text-amber-400 underline font-semibold">
                  contact@proxi-saas.fr
                </a>
                . Vous disposez également du droit d'introduire une réclamation auprès de la{" "}
                <strong className="text-white">CNIL</strong> (
                <a
                  href="https://www.cnil.fr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-amber-400"
                >
                  www.cnil.fr
                </a>
                ).
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 3 : COOKIES */}
        <section className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2.5">
            <span className="text-amber-400">3.</span> Politique relative aux cookies
          </h2>

          <div className="bg-zinc-900/60 border border-white/10 rounded-3xl p-6 sm:p-8 text-xs sm:text-sm leading-relaxed text-zinc-300 space-y-3">
            <p>
              Le site <strong className="text-white">www.proxi-saas.fr</strong> et les pages vitrines associées n'utilisent{" "}
              <strong className="text-emerald-400">aucun cookie publicitaire, traceur marketing ou outil d'analyse tiers</strong>.
            </p>
            <p>
              Seuls des mécanismes de stockage technique strictement nécessaires au fonctionnement du service (maintien de la session d'administration des commerçants et sécurité) sont utilisés. Conformément aux recommandations de la CNIL, ces traceurs techniques indispensables sont exemptés du recueil préalable de consentement.
            </p>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-10 text-center text-xs text-zinc-500 px-4">
        <p>© 2026 VitrineFlash (www.proxi-saas.fr) — Tous droits réservés.</p>
      </footer>
    </div>
  );
}