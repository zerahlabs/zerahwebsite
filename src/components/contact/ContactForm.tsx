"use client";

import { useRef, useState, type FormEvent } from "react";
import { Check, Copy, Mail, MessageCircle } from "lucide-react";
import { SITE, mailtoHref, whatsappHref } from "@/lib/site";

type FieldName =
  | "name"
  | "company"
  | "email"
  | "phone"
  | "industry"
  | "location"
  | "processes"
  | "notes";

type Values = Record<FieldName, string>;
type Errors = Partial<Record<FieldName, string>>;

const INDUSTRIES = [
  "Manufacturing",
  "Export / import",
  "Distribution / trading",
  "Retail",
  "Real estate",
  "Professional services",
  "Technology / software",
  "Healthcare",
  "Education",
  "Other",
];

const INITIAL: Values = {
  name: "",
  company: "",
  email: "",
  phone: "",
  industry: "",
  location: "",
  processes: "",
  notes: "",
};

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.company.trim()) errors.company = "Please enter your company name.";
  if (!values.email.trim()) {
    errors.email = "Please enter your business email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "That email address doesn't look right.";
  }
  if (!values.phone.trim()) {
    errors.phone = "Please enter a phone number.";
  } else if (values.phone.replace(/\D/g, "").length < 8) {
    errors.phone = "That phone number doesn't look right.";
  }
  if (!values.industry) errors.industry = "Please choose an industry.";
  if (!values.location.trim()) errors.location = "Please enter your location.";
  if (!values.processes.trim()) {
    errors.processes = "Tell us at least one process you'd like to automate.";
  }
  return errors;
}

function composeBody(v: Values): string {
  return [
    `Name: ${v.name}`,
    `Company: ${v.company}`,
    `Email: ${v.email}`,
    `Phone: ${v.phone}`,
    `Industry: ${v.industry}`,
    `Location: ${v.location}`,
    ``,
    `Processes to automate:`,
    v.processes,
    ``,
    `Additional notes:`,
    v.notes.trim() || "(none)",
  ].join("\n");
}

export default function ContactForm() {
  const [values, setValues] = useState<Values>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [prepared, setPrepared] = useState(false);
  const [copied, setCopied] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const set = (field: FieldName, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);

    const firstError = (Object.keys(found) as FieldName[])[0];
    if (firstError) {
      window.setTimeout(() => {
        document.getElementById(`field-${firstError}`)?.focus();
      }, 0);
      return;
    }

    const subject = `AI Business Assessment — ${values.company} (${values.name})`;
    const href = mailtoHref(subject, composeBody(values));
    setPrepared(true);
    setCopied(false);
    window.location.href = href;
  };

  const whatsappMessage = () =>
    whatsappHref(
      `Hello ${SITE.founder}, I'd like to book an AI business assessment.\n\nName: ${values.name || "—"}\nCompany: ${values.company || "—"}\nProcesses I'd like to automate: ${values.processes || "—"}`
    );

  const copyEnquiry = async () => {
    const subject = `AI Business Assessment — ${values.company} (${values.name})`;
    const text = `Subject: ${subject}\n\n${composeBody(values)}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      /* clipboard unavailable — user can still use email or WhatsApp */
    }
  };

  const errorFor = (field: FieldName) =>
    errors[field] ? (
      <span className="error" id={`error-${field}`} role="alert">
        {errors[field]}
      </span>
    ) : null;

  const invalid = (field: FieldName) => (errors[field] ? "true" : "false");

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      aria-label="AI business assessment enquiry"
      className="border border-paper-line bg-white/60 p-6 md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {/* name */}
        <div className="field">
          <label htmlFor="field-name">Name *</label>
          <input
            id="field-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={invalid("name")}
            aria-describedby={errors.name ? "error-name" : undefined}
          />
          {errorFor("name")}
        </div>

        {/* company */}
        <div className="field">
          <label htmlFor="field-company">Company name *</label>
          <input
            id="field-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder="Your business"
            value={values.company}
            onChange={(e) => set("company", e.target.value)}
            aria-invalid={invalid("company")}
            aria-describedby={errors.company ? "error-company" : undefined}
          />
          {errorFor("company")}
        </div>

        {/* email */}
        <div className="field">
          <label htmlFor="field-email">Business email *</label>
          <input
            id="field-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={invalid("email")}
            aria-describedby={errors.email ? "error-email" : undefined}
          />
          {errorFor("email")}
        </div>

        {/* phone */}
        <div className="field">
          <label htmlFor="field-phone">Phone number *</label>
          <input
            id="field-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 ..."
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            aria-invalid={invalid("phone")}
            aria-describedby={errors.phone ? "error-phone" : undefined}
          />
          {errorFor("phone")}
        </div>

        {/* industry */}
        <div className="field">
          <label htmlFor="field-industry">Industry *</label>
          <select
            id="field-industry"
            name="industry"
            value={values.industry}
            onChange={(e) => set("industry", e.target.value)}
            aria-invalid={invalid("industry")}
            aria-describedby={errors.industry ? "error-industry" : undefined}
          >
            <option value="">Select your industry</option>
            {INDUSTRIES.map((industry) => (
              <option key={industry} value={industry}>
                {industry}
              </option>
            ))}
          </select>
          {errorFor("industry")}
        </div>

        {/* location */}
        <div className="field">
          <label htmlFor="field-location">Location *</label>
          <input
            id="field-location"
            name="location"
            type="text"
            autoComplete="address-level2"
            placeholder="City, state"
            value={values.location}
            onChange={(e) => set("location", e.target.value)}
            aria-invalid={invalid("location")}
            aria-describedby={errors.location ? "error-location" : undefined}
          />
          {errorFor("location")}
        </div>

        {/* processes */}
        <div className="field sm:col-span-2">
          <label htmlFor="field-processes">
            What processes would you like to automate? *
          </label>
          <textarea
            id="field-processes"
            name="processes"
            rows={4}
            placeholder="For example: invoice processing, lead follow-ups, export documentation, daily reports…"
            value={values.processes}
            onChange={(e) => set("processes", e.target.value)}
            aria-invalid={invalid("processes")}
            aria-describedby={errors.processes ? "error-processes" : undefined}
          />
          {errorFor("processes")}
        </div>

        {/* notes */}
        <div className="field sm:col-span-2">
          <label htmlFor="field-notes">
            Anything else we should know? (optional)
          </label>
          <textarea
            id="field-notes"
            name="notes"
            rows={3}
            placeholder="Software you use, team size, deadlines…"
            value={values.notes}
            onChange={(e) => set("notes", e.target.value)}
          />
        </div>
      </div>

      <div className="mt-7 border-t border-paper-line pt-6">
        <button type="submit" className="btn btn-primary w-full sm:w-auto uppercase tracking-[0.07em] text-[0.8rem] font-semibold">
          Send enquiry
        </button>
        <p className="mt-3 text-[0.85rem] leading-relaxed text-ink-mute">
          This opens your email app with the details filled in — you review and
          press send. Nothing is stored on this website.
        </p>
      </div>

      {/* Honest fallback status — never claims the message was sent */}
      {prepared && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 border border-ink bg-paper-deep/70 p-5"
        >
          <p className="flex items-center gap-2 text-[0.975rem] font-medium tracking-tight">
            <Mail size={16} aria-hidden="true" />
            Your email app should be opening now.
          </p>
          <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">
            Your enquiry has been prepared but{" "}
            <strong className="font-medium text-ink">not sent yet</strong> —
            press send inside your email app to complete it. If nothing opened,
            use one of these options:
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <a href={mailtoHref(
              `AI Business Assessment — ${values.company} (${values.name})`,
              composeBody(values)
            )} className="btn btn-dark py-2.5! px-4! text-sm">
              <Mail size={15} aria-hidden="true" />
              Open email again
            </a>
            <a
              href={whatsappMessage()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost py-2.5! px-4! text-sm"
            >
              <MessageCircle size={15} aria-hidden="true" />
              Send via WhatsApp
            </a>
            <button
              type="button"
              onClick={copyEnquiry}
              className="btn btn-ghost py-2.5! px-4! text-sm"
            >
              {copied ? (
                <>
                  <Check size={15} aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy size={15} aria-hidden="true" />
                  Copy enquiry
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
