"use client";

import { FormEvent, useMemo, useState } from "react";
import { FiCheckCircle, FiSend } from "react-icons/fi";

import { personal, socialLinks } from "@/lib/siteData";
import { isEmail } from "@/lib/utils";
import { ContactFormValues } from "@/types";

type ContactErrors = Partial<Record<keyof ContactFormValues, string>>;

const defaultValues: ContactFormValues = {
  name: "",
  email: "",
  message: "",
};

/**
 * Contact section with client-side validation and optional Formspree endpoint.
 */
export default function Contact() {
  const [values, setValues] = useState<ContactFormValues>(defaultValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

  const hasErrors = useMemo(
    () => Object.values(errors).some(Boolean),
    [errors],
  );

  const validate = (input: ContactFormValues): ContactErrors => {
    const nextErrors: ContactErrors = {};

    if (!input.name.trim()) {
      nextErrors.name = "Name is required.";
    }

    if (!input.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!isEmail(input.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!input.message.trim()) {
      nextErrors.message = "Message is required.";
    } else if (input.message.trim().length < 20) {
      nextErrors.message = "Message should be at least 20 characters.";
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatusMessage("Please correct the highlighted fields.");
      return;
    }

    setIsSubmitting(true);

    try {
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        });

        if (!response.ok) {
          throw new Error("Failed to send message");
        }

        setStatusMessage("Message sent successfully.");
      } else {
        const mailto = `mailto:${personal.contactEmail}?subject=Portfolio Contact from ${encodeURIComponent(values.name)}&body=${encodeURIComponent(`${values.message}\n\nFrom: ${values.email}`)}`;
        window.location.href = mailto;
        setStatusMessage("Opening your email client...");
      }

      setValues(defaultValues);
      setErrors({});
    } catch {
      setStatusMessage("Unable to send message right now. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 bg-[linear-gradient(180deg,#0f130f_0%,#1a1f15_45%,#2b1c13_100%)] px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="section-kicker">Contact</p>
          <h2 className="section-title">Let us build something solid together.</h2>
          <p className="section-body mt-4">
            {personal.objective} Based in {personal.location}.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {socialLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-brand-green/45 px-4 text-sm text-brand-sand transition hover:bg-brand-green/20"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-3xl border border-brand-brown/45 bg-brand-black/65 p-6"
        >
          <label className="mb-4 block">
            <span className="mb-2 block text-sm text-brand-sand">Name</span>
            <input
              value={values.name}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, name: event.target.value }))
              }
              className="h-11 w-full rounded-xl border border-brand-green/45 bg-brand-black px-3 text-white outline-none transition focus:border-brand-brown"
              placeholder="Your name"
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name ? <span className="mt-2 block text-xs text-red-300">{errors.name}</span> : null}
          </label>

          <label className="mb-4 block">
            <span className="mb-2 block text-sm text-brand-sand">Email</span>
            <input
              value={values.email}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, email: event.target.value }))
              }
              className="h-11 w-full rounded-xl border border-brand-green/45 bg-brand-black px-3 text-white outline-none transition focus:border-brand-brown"
              placeholder="you@example.com"
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email ? <span className="mt-2 block text-xs text-red-300">{errors.email}</span> : null}
          </label>

          <label className="mb-4 block">
            <span className="mb-2 block text-sm text-brand-sand">Message</span>
            <textarea
              value={values.message}
              onChange={(event) =>
                setValues((prev) => ({ ...prev, message: event.target.value }))
              }
              className="min-h-36 w-full rounded-xl border border-brand-green/45 bg-brand-black px-3 py-2 text-white outline-none transition focus:border-brand-brown"
              placeholder="Tell me about your idea"
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message ? (
              <span className="mt-2 block text-xs text-red-300">{errors.message}</span>
            ) : null}
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-green px-6 text-sm font-semibold text-white transition hover:bg-brand-green/85 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Sending..." : "Send Message"} <FiSend />
          </button>

          {statusMessage ? (
            <p className="mt-4 inline-flex items-center gap-2 text-sm text-brand-sand">
              <FiCheckCircle /> {statusMessage}
            </p>
          ) : null}

          <p className="mt-3 text-xs text-brand-muted">
            {hasErrors ? "Fix validation errors to continue." : "All fields are required."}
          </p>
        </form>
      </div>
    </section>
  );
}
