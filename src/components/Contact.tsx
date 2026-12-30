import { useState, type FormEvent } from "react";

const apiBaseUrl = import.meta.env.VITE_API_URL?.replace(/\/+$/, "") ?? "";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;
    const requestBody = Object.fromEntries(new FormData(form).entries());
    setIsSubmitting(true);
    setSubmissionError(null);
    setSubmitted(false);

    let response: Response;
    try {
      response = await fetch(`${apiBaseUrl}/api/quotes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });
    } catch {
      setSubmissionError(
        "Impossible de joindre le serveur. Vérifiez votre connexion puis réessayez.",
      );
      setIsSubmitting(false);
      return;
    }

    let responseBody: unknown;
    try {
      responseBody = await response.json();
    } catch {
      setSubmissionError("Le serveur a renvoyé une réponse invalide. Réessayez plus tard.");
      setIsSubmitting(false);
      return;
    }

    if (!response.ok) {
      const errorMessage =
        typeof responseBody === "object" &&
        responseBody !== null &&
        "error" in responseBody &&
        typeof responseBody.error === "string"
          ? responseBody.error
          : "La demande n’a pas pu être enregistrée. Vérifiez les champs puis réessayez.";
      setSubmissionError(errorMessage);
      setIsSubmitting(false);
      return;
    }

    const whatsappMessage = [
      "Bonjour NGK ELECTRICITY, je souhaite un devis.",
      `Nom : ${requestBody.fullName}`,
      `Téléphone : ${requestBody.phone}`,
      `Zone : ${requestBody.area}`,
      `Service : ${requestBody.service}`,
      `Détails : ${requestBody.details}`,
    ].join("\n");
    const nextWhatsappUrl = `https://wa.me/2290194350827?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(nextWhatsappUrl, "_blank", "noopener,noreferrer");

    setSubmitted(true);
    setIsSubmitting(false);
    form.reset();
  };

  return (
    <section id="contact" className="bg-light-surface py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <span className="font-label text-label-sm text-copper-accent uppercase">
            Contact &amp; Devis
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
            Parlons de votre besoin électrique
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Demandez un devis gratuit ou contactez directement notre équipe technique sur WhatsApp
            pour une intervention rapide.
          </p>

          <div className="flex flex-col gap-4 pt-2">
            <div className="p-4 rounded-sm bg-light-surface-container-low border border-light-outline-variant flex items-start gap-4">
              <span
                className="material-symbols-outlined text-title-lg text-copper-accent shrink-0"
                aria-hidden="true"
              >
                location_on
              </span>
              <div>
                <p className="font-label text-label-lg text-light-on-surface">
                  Zone d&#39;intervention
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Cotonou &amp; Abomey-Calavi, Bénin (Fidjrossè, Akpakpa, Cadjèhoun, Godomey,
                  Calavi)
                </p>
              </div>
            </div>

            <div className="p-4 rounded-sm bg-light-surface-container-low border border-light-outline-variant flex items-start gap-4">
              <span
                className="material-symbols-outlined text-title-lg text-light-primary shrink-0"
                aria-hidden="true"
              >
                call
              </span>
              <div>
                <p className="font-label text-label-lg text-light-on-surface">
                  Téléphone direct
                </p>
                <p className="font-mono text-mono-sm text-light-on-surface tabular-nums mt-0.5">
                  +229 01 91 25 49 71
                </p>
              </div>
            </div>

            <div className="p-4 rounded-sm bg-light-surface-container-low border border-light-outline-variant flex items-start gap-4">
              <span
                className="material-symbols-outlined text-title-lg text-light-primary shrink-0"
                aria-hidden="true"
              >
                chat
              </span>
              <div>
                <p className="font-label text-label-lg text-light-on-surface">WhatsApp</p>
                <div className="mt-0.5 flex flex-col font-mono text-mono-sm text-light-on-surface">
                  <a href="https://wa.me/2290194350827" target="_blank" rel="noopener noreferrer">
                    +229 01 94 35 08 27
                  </a>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-sm bg-light-surface-container-low border border-light-outline-variant flex items-start gap-4">
              <span
                className="material-symbols-outlined text-title-lg text-light-primary shrink-0"
                aria-hidden="true"
              >
                mail
              </span>
              <div>
                <p className="font-label text-label-lg text-light-on-surface">
                  Email professionnel
                </p>
                <p className="font-mono text-mono-sm text-light-on-surface mt-0.5">
                  nicolasgk171@gmail.com
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <a
              href="https://wa.me/2290194350827"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-volt-neon text-on-volt-neon font-label text-label-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                chat
              </span>
              <span>Discuter sur WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            id="quote-form"
            onSubmit={handleSubmit}
            className="p-6 lg:p-10 rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-6"
          >
            <h3 className="font-headline text-title-lg text-light-on-surface">
              Demander un devis gratuit
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="flex flex-col gap-2">
                <span className="font-label text-label-lg text-light-on-surface">
                  Nom complet
                </span>
                <input
                  type="text"
                  name="fullName"
                  required
                  minLength={2}
                  maxLength={100}
                  autoComplete="name"
                  placeholder="Ex. : Arnaud Dossou"
                  className="w-full px-4 py-3 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder-light-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-label text-label-lg text-light-on-surface">
                  Téléphone / WhatsApp
                </span>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined absolute left-3.5 text-light-on-surface-variant text-title-lg pointer-events-none"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    required
                    minLength={6}
                    maxLength={30}
                    autoComplete="tel"
                    placeholder="+229 01 97 00 00 00"
                    inputMode="tel"
                    className="w-full pl-11 pr-4 py-3 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder-light-on-surface-variant font-mono text-mono-sm tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </div>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="flex flex-col gap-2">
                <span className="font-label text-label-lg text-light-on-surface">
                  Zone / Quartier
                </span>
                <select
                  name="area"
                  className="w-full px-4 py-3 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                >
                  <option value="Cotonou">Cotonou</option>
                  <option value="Abomey-Calavi">Abomey-Calavi</option>
                  <option value="Godomey">Godomey</option>
                  <option value="Autre">Autre commune voisine</option>
                </select>
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-label text-label-lg text-light-on-surface">
                  Service souhaité
                </span>
                <select
                  name="service"
                  className="w-full px-4 py-3 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                >
                  <option>Installation électrique</option>
                  <option>Dépannage électrique</option>
                  <option>Caméras de surveillance</option>
                  <option>Maintenance électrique</option>
                  <option>Tableau électrique</option>
                  <option>Mise aux normes</option>
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-2">
              <span className="font-label text-label-lg text-light-on-surface">
                Détails de votre besoin
              </span>
              <textarea
                name="details"
                rows={4}
                required
                minLength={10}
                maxLength={5000}
                placeholder="Décrivez brièvement votre panne, votre bâtiment ou les travaux souhaités..."
                className="w-full px-4 py-3 rounded-sm bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder-light-on-surface-variant font-body text-body-md focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </label>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-volt-orange text-on-volt-orange font-label text-label-lg transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary active:scale-[0.98] cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  send
                </span>
                <span>
                  {isSubmitting ? "Envoi en cours…" : "Envoyer ma demande de devis"}
                </span>
              </button>
              <span className="font-body text-label-sm text-light-on-surface-variant">
                Réponse rapide · Sans engagement
              </span>
            </div>

            {submitted && (
              <div
                id="quote-feedback"
                role="status"
                className="p-4 rounded-sm bg-light-secondary-container text-light-on-secondary-container font-body text-body-md"
              >
                Merci ! Votre demande de devis a bien été enregistrée. Un technicien NGK
                ELECTRICITY vous contactera rapidement.
              </div>
            )}
            {submissionError && (
              <div
                role="alert"
                className="p-4 rounded-sm bg-light-error-container text-light-on-error-container font-body text-body-md"
              >
                {submissionError}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
