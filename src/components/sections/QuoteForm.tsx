"use client";

import { useEffect, useId, useState } from "react";
import { useForm, type FieldError } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";
import { quoteSchema, type QuoteInput } from "@/lib/validation";
import { budgetOptions, quoteServiceOptions } from "@/data/services";
import type { QuoteServiceValue } from "@/types";
import { cn, whatsappLink } from "@/lib/utils";
import { site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Reveal } from "@/components/motion/Reveal";

type Status = { kind: "idle" } | { kind: "sent"; url: string };

const inputBase =
  "peer w-full border-0 border-b bg-transparent px-0 pb-3 pt-2 text-base text-paper placeholder:text-paper/30 transition-colors focus:outline-none focus:ring-0 [color-scheme:dark]";

function Field({
  label,
  error,
  children,
  className,
  htmlFor,
  hint,
}: {
  label: string;
  error?: FieldError;
  children: React.ReactNode;
  className?: string;
  htmlFor: string;
  hint?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <label htmlFor={htmlFor} className="eyebrow block text-[0.62rem] text-paper/55">
        {label}
        {hint && <span className="ml-2 normal-case tracking-normal text-paper/35">{hint}</span>}
      </label>
      {children}
      <AnimatePresence>
        {error?.message && (
          <motion.p
            id={`${htmlFor}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 flex items-center gap-1.5 text-xs text-amber"
          >
            <AlertCircle className="size-3.5 shrink-0" />
            {error.message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

const frDate = (iso: string) => {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
};

/** Message WhatsApp prêt à envoyer (*texte* = gras dans WhatsApp). */
function buildWhatsAppMessage(v: QuoteInput) {
  const service = quoteServiceOptions.find((o) => o.value === v.service)?.label ?? v.service;
  return [
    "*Demande de devis — SPART VISION*",
    "",
    `*Nom :* ${v.fullName}`,
    `*Téléphone :* ${v.phone}`,
    `*E-mail :* ${v.email}`,
    `*Prestation :* ${service}`,
    `*Date souhaitée :* ${v.date ? frDate(v.date) : "À définir"}`,
    `*Lieu :* ${v.location}`,
    `*Budget estimatif :* ${v.budget}`,
    "",
    "*Description du projet :*",
    v.message,
  ].join("\n");
}

export function QuoteForm({ defaultService }: { defaultService?: QuoteServiceValue }) {
  const id = useId();
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [minDate, setMinDate] = useState<string>();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(quoteSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      service: defaultService,
      date: "",
      location: "",
      budget: undefined,
      message: "",
      website: "",
      startedAt: 0,
    },
  });

  useEffect(() => {
    setValue("startedAt", Date.now());
    const d = new Date();
    setMinDate(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`);
  }, [setValue]);

  useEffect(() => {
    if (defaultService) setValue("service", defaultService);
  }, [defaultService, setValue]);

  const onSubmit = (data: QuoteInput) => {
    if (data.website) return; // robot : champ piège rempli

    // 1) La demande est transmise via WhatsApp au numéro de SPART VISION.
    const url = whatsappLink(buildWhatsAppMessage(data));
    const win = window.open(url, "_blank");
    if (win) win.opener = null;
    else window.location.href = url; // fenêtre bloquée : ouverture dans l’onglet courant
    setStatus({ kind: "sent", url });

    // 2) Copie par e-mail / webhook si un canal est configuré côté serveur (facultatif).
    fetch("/api/devis", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      keepalive: true,
    }).catch(() => {});
  };

  const describedBy = (name: keyof QuoteInput) => (errors[name] ? `${id}-${name}-error` : undefined);
  const lineCls = (name: keyof QuoteInput) =>
    cn(inputBase, errors[name] ? "border-amber" : "border-paper/20 focus:border-flame");

  return (
    <section id="devis" aria-labelledby="devis-title" className="grain relative overflow-hidden bg-maroon-deep py-24 sm:py-32 lg:py-40">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_10%,rgba(51,0,0,1),transparent_55%),radial-gradient(ellipse_at_0%_100%,rgba(246,139,31,0.10),transparent_45%)]" aria-hidden />

      <div className="container-x relative grid gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <SectionTitle
            index="08"
            eyebrow="Demande de devis"
            title={<span id="devis-title">Donnez vie à votre <em className="text-flame">prochain projet.</em></span>}
            subtitle="Parlez-nous de votre projet et notre équipe vous accompagnera dans sa réalisation."
          />
          <Reveal delay={0.1} className="mt-10 hidden border-t border-paper/10 pt-8 lg:block">
            <p className="text-sm leading-relaxed text-paper/55">Vous préférez échanger directement ?</p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-3 text-paper transition-colors hover:text-flame"
            >
              <WhatsAppIcon className="size-5 text-flame" />
              <span className="font-serif text-2xl italic">Écrivez-nous sur WhatsApp</span>
            </a>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-7 lg:col-start-6">
          <div className="relative border border-paper/10 bg-ink/50 p-6 backdrop-blur-sm sm:p-10 lg:p-12">
            <AnimatePresence mode="wait">
              {status.kind === "sent" ? (
                <motion.div
                  key="ok"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[420px] flex-col items-start justify-center"
                  role="status"
                >
                  <CheckCircle2 className="size-12 text-flame" strokeWidth={1.25} />
                  <h3 className="display mt-6 text-4xl text-paper sm:text-5xl">Votre demande est prête dans WhatsApp.</h3>
                  <p className="mt-4 max-w-md leading-relaxed text-paper/65">
                    Votre message a été rédigé automatiquement. Appuyez sur{" "}
                    <strong className="text-paper">Envoyer</strong> dans WhatsApp pour nous le transmettre : nous
                    vous répondrons rapidement.
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                  <Button href={status.url} external>
                    <WhatsAppIcon className="size-4" /> Rouvrir WhatsApp
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      reset();
                      setValue("startedAt", Date.now());
                      setStatus({ kind: "idle" });
                    }}
                  >
                    <RotateCcw className="size-4" /> Nouvelle demande
                  </Button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  aria-busy={isSubmitting}
                  className="grid gap-x-8 gap-y-9 sm:grid-cols-2"
                >
                  <Field label="Nom complet *" htmlFor={`${id}-fullName`} error={errors.fullName}>
                    <input
                      id={`${id}-fullName`}
                      autoComplete="name"
                      placeholder="Votre nom et prénom"
                      aria-invalid={!!errors.fullName}
                      aria-describedby={describedBy("fullName")}
                      className={lineCls("fullName")}
                      {...register("fullName")}
                    />
                  </Field>

                  <Field label="Téléphone *" htmlFor={`${id}-phone`} error={errors.phone}>
                    <input
                      id={`${id}-phone`}
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="+237 6XX XX XX XX"
                      aria-invalid={!!errors.phone}
                      aria-describedby={describedBy("phone")}
                      className={lineCls("phone")}
                      {...register("phone")}
                    />
                  </Field>

                  <Field label="Adresse e-mail *" htmlFor={`${id}-email`} error={errors.email}>
                    <input
                      id={`${id}-email`}
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="vous@exemple.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={describedBy("email")}
                      className={lineCls("email")}
                      {...register("email")}
                    />
                  </Field>

                  <Field label="Type de prestation *" htmlFor={`${id}-service`} error={errors.service}>
                    <select
                      id={`${id}-service`}
                      aria-invalid={!!errors.service}
                      aria-describedby={describedBy("service")}
                      className={cn(lineCls("service"), "cursor-pointer appearance-none [&>option]:bg-ink")}
                      defaultValue=""
                      {...register("service")}
                    >
                      <option value="" disabled>
                        Sélectionnez une prestation
                      </option>
                      {quoteServiceOptions.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Date souhaitée" hint="(facultatif)" htmlFor={`${id}-date`} error={errors.date}>
                    <input
                      id={`${id}-date`}
                      type="date"
                      min={minDate}
                      aria-invalid={!!errors.date}
                      aria-describedby={describedBy("date")}
                      className={lineCls("date")}
                      {...register("date")}
                    />
                  </Field>

                  <Field label="Lieu de la prestation *" htmlFor={`${id}-location`} error={errors.location}>
                    <input
                      id={`${id}-location`}
                      placeholder="Ex. : Douala, Bonapriso"
                      aria-invalid={!!errors.location}
                      aria-describedby={describedBy("location")}
                      className={lineCls("location")}
                      {...register("location")}
                    />
                  </Field>

                  <Field label="Budget estimatif *" htmlFor={`${id}-budget`} error={errors.budget} className="sm:col-span-2">
                    <select
                      id={`${id}-budget`}
                      aria-invalid={!!errors.budget}
                      aria-describedby={describedBy("budget")}
                      className={cn(lineCls("budget"), "cursor-pointer appearance-none [&>option]:bg-ink")}
                      defaultValue=""
                      {...register("budget")}
                    >
                      <option value="" disabled>
                        Sélectionnez une fourchette
                      </option>
                      {budgetOptions.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Description du projet *" htmlFor={`${id}-message`} error={errors.message} className="sm:col-span-2">
                    <textarea
                      id={`${id}-message`}
                      rows={4}
                      placeholder="Parlez-nous de votre événement, de vos envies, du nombre d’invités…"
                      aria-invalid={!!errors.message}
                      aria-describedby={describedBy("message")}
                      className={cn(lineCls("message"), "resize-y")}
                      {...register("message")}
                    />
                  </Field>

                  {/* Anti-robots : champ invisible pour les humains */}
                  <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label htmlFor={`${id}-website`}>Ne pas remplir</label>
                    <input id={`${id}-website`} tabIndex={-1} autoComplete="off" {...register("website")} />
                  </div>
                  <input type="hidden" {...register("startedAt", { valueAsNumber: true })} />

                  <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="flex items-start gap-2 text-xs leading-relaxed text-paper/45">
                      <WhatsAppIcon className="mt-0.5 size-3.5 shrink-0 text-flame" />
                      <span>
                        * Champs obligatoires. Votre demande nous sera transmise via WhatsApp au{" "}
                        {site.phone.display}.
                      </span>
                    </p>
                    <Button type="submit" size="lg" disabled={isSubmitting} className="w-full shrink-0 sm:w-auto">
                      Envoyer ma demande
                      <ArrowRight className="size-4 transition-transform duration-500 group-hover/btn:translate-x-1" />
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
