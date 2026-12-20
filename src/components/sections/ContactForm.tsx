"use client";

import { useId, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

const empty: ContactInput = { name: "", email: "", message: "", company: "" };

function validate(values: ContactInput, only?: Field): Errors {
  const result = contactSchema.safeParse(values);
  if (result.success) return {};
  const errors: Errors = {};
  for (const issue of result.error.issues) {
    const key = issue.path[0] as Field;
    if (only && key !== only) continue;
    if (key && !errors[key]) errors[key] = issue.message;
  }
  return errors;
}

export function ContactForm() {
  const id = useId();
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const set = (k: keyof ContactInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    if (touched[k as Field]) setErrors((prev) => ({ ...prev, [k]: validate(next, k as Field)[k as Field] }));
  };
  const blur = (k: Field) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors((prev) => ({ ...prev, [k]: validate(values, k)[k] }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "sending") return;
    const errs = validate(values);
    setTouched({ name: true, email: true, message: true });
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = (["name", "email", "message"] as Field[]).find((f) => errs[f]);
      document.getElementById(`${id}-${first}`)?.focus();
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setStatus({ kind: "sent" });
      setValues(empty);
      setTouched({});
    } catch (err) {
      setStatus({ kind: "error", message: (err as Error).message || "Network error. Please try again." });
    }
  }

  const fieldClass = (k: Field) =>
    cn(
      "peer w-full border-b bg-transparent pt-7 pb-3 text-step-1 text-fg outline-none transition-colors duration-300 placeholder:text-transparent focus:border-accent",
      errors[k] ? "border-accent" : "border-line-strong",
    );
  const labelClass =
    "label pointer-events-none absolute top-0 left-0 transition-colors duration-300 peer-focus:!text-accent";

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status.kind === "sent" ? (
          <m.div
            key="sent"
            role="status"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6, ease: ease.out }}
            className="rounded-lg border border-line bg-elev p-8 sm:p-12"
          >
            <svg width="56" height="24" viewBox="0 0 56 24" aria-hidden="true" className="mb-8 text-accent">
              <path d="M0 12h56" stroke="currentColor" strokeWidth="2" />
            </svg>
            <p className="text-step-3 leading-none font-medium tracking-[-0.04em]">Signal received.</p>
            <p className="mt-4 max-w-md text-muted">
              Thanks for reaching out — your message is in my inbox and I&apos;ll get back to you soon.
            </p>
            <button
              type="button"
              onClick={() => setStatus({ kind: "idle" })}
              className="btn btn-ghost btn-sm mt-8"
            >
              Send another
            </button>
          </m.div>
        ) : (
          <m.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="grid gap-8 sm:grid-cols-2"
            aria-describedby={status.kind === "error" ? `${id}-status` : undefined}
          >
            {(["name", "email"] as const).map((k) => (
              <div key={k} className="relative">
                <input
                  id={`${id}-${k}`}
                  name={k}
                  type={k === "email" ? "email" : "text"}
                  autoComplete={k === "email" ? "email" : "name"}
                  placeholder={k}
                  value={values[k]}
                  onChange={set(k)}
                  onBlur={blur(k)}
                  aria-invalid={!!errors[k]}
                  aria-describedby={errors[k] ? `${id}-${k}-error` : undefined}
                  className={fieldClass(k)}
                  required
                />
                <label htmlFor={`${id}-${k}`} className={labelClass}>
                  {k === "name" ? "Your name" : "Email"}
                </label>
                <FieldError id={`${id}-${k}-error`} message={errors[k]} />
              </div>
            ))}
            <div className="relative sm:col-span-2">
              <textarea
                id={`${id}-message`}
                name="message"
                rows={5}
                placeholder="message"
                value={values.message}
                onChange={set("message")}
                onBlur={blur("message")}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? `${id}-message-error` : undefined}
                className={cn(fieldClass("message"), "resize-none")}
                data-lenis-prevent
                required
              />
              <label htmlFor={`${id}-message`} className={labelClass}>
                What are you building?
              </label>
              <FieldError id={`${id}-message-error`} message={errors.message} />
            </div>

            {/* Honeypot: hidden from people and assistive tech; bots fill it in. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Company
                <input
                  tabIndex={-1}
                  autoComplete="off"
                  name="company"
                  value={values.company}
                  onChange={set("company")}
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
              <button type="submit" className="btn btn-solid" disabled={status.kind === "sending"}>
                {status.kind === "sending" ? (
                  <>
                    <span
                      className="size-3 animate-spin rounded-full border-2 border-current border-t-transparent"
                      aria-hidden="true"
                    />
                    Sending…
                  </>
                ) : (
                  <>
                    Send message
                    <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M4 12h15m0 0l-6-6m6 6l-6 6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>
                  </>
                )}
              </button>
              <p
                id={`${id}-status`}
                role="status"
                aria-live="polite"
                className={cn("text-sm", status.kind === "error" && "text-accent")}
              >
                {status.kind === "error" ? status.message : ""}
              </p>
            </div>
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message ? (
        <m.p
          id={id}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-2 text-sm text-accent"
        >
          {message}
        </m.p>
      ) : null}
    </AnimatePresence>
  );
}
