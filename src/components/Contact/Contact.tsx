"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { siteEmail } from "@/lib/site";
import styles from "./Contact.module.scss";

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof ContactFormData, string>>;

const links = [
  { label: "Email", value: siteEmail, href: `mailto:${siteEmail}` },
  { label: "Phone", value: "+20 100 659 0914", href: "tel:+201006590914" },
  { label: "LinkedIn", value: "mohamed-ahmed-1b036527b", href: "https://www.linkedin.com/in/mohamed-ahmed-1b036527b/" },
  { label: "GitHub", value: "Mohamedahmed27111", href: "https://github.com/Mohamedahmed27111" },
];

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [copyMessage, setCopyMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!formData.name.trim()) next.name = "Enter your name.";
    if (!formData.email.trim()) next.email = "Enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) next.email = "Enter a valid email address, like name@example.com.";
    if (!formData.message.trim()) next.message = "Write a message.";
    else if (formData.message.trim().length < 10) next.message = "Write at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const openMailtoFallback = () => {
    const subject = encodeURIComponent(`Portfolio contact from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`);
    window.location.href = `mailto:${siteEmail}?subject=${subject}&body=${body}`;
    setStatus("success");
    setStatusMessage("Your email app should open with the message ready to send.");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    setStatusMessage("");

    const payload = new FormData(e.currentTarget);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          website: payload.get("website"),
        }),
      });
      const result = await response.json() as { fallback?: boolean; message?: string };

      if (response.status === 503 && result.fallback) {
        openMailtoFallback();
        return;
      }

      if (!response.ok) {
        setStatus("error");
        setStatusMessage(result.message ?? "Your message could not be sent. Please try again or email me directly.");
        return;
      }

      setStatus("success");
      setStatusMessage("Your message has been sent. Thanks for getting in touch.");
      setFormData({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
      setStatusMessage("We couldn't reach the contact service. Please try again or email me directly.");
    }
  };

  const set = (key: keyof ContactFormData) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData({ ...formData, [key]: e.target.value });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteEmail);
      setCopied(true);
      setCopyMessage("Copied");
      window.setTimeout(() => {
        setCopied(false);
        setCopyMessage("");
      }, 1800);
    } catch {
      setCopied(false);
      setCopyMessage("Unable to copy email");
    }
  };

  return (
    <section id="contact" className="section">
      <div className={`wrap ${styles.grid}`}>
        <div>
          <h2 className="h2" data-reveal="head">Contact</h2>
          <p className={styles.intro} data-reveal="up">
            I&apos;m open to full-stack and front-end roles, and to freelance projects. Email is the fastest way to reach me.
          </p>
          <ul className={styles.links} data-reveal="up" style={{ "--i": 1 } as React.CSSProperties}>
            {links.map((l) => (
              <li key={l.label}>
                <span className={styles.linkLabel}>{l.label}</span>
                {l.label === "Email" ? (
                  <div className={styles.emailRow}>
                    <a href={l.href} className="ulink">{l.value}</a>
                    <button type="button" className={styles.copyEmail} onClick={copyEmail}>
                      {copied ? "Copied" : "Copy email"}
                    </button>
                    <span className={styles.copyMessage} aria-live="polite">{copyMessage}</span>
                  </div>
                ) : (
                  <a
                    href={l.href}
                    className="ulink"
                    {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    {l.value}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <form className={styles.form} onSubmit={handleSubmit} noValidate data-reveal="pop" style={{ "--i": 1 } as React.CSSProperties}>
          <div className={styles.honeypot} aria-hidden="true">
            <label htmlFor="website">Leave this field empty</label>
            <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          </div>
          <div className={styles.field}>
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              autoComplete="name"
              value={formData.name}
              onChange={set("name")}
              maxLength={100}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && <span id="name-error" className={styles.error} role="alert">{errors.name}</span>}
          </div>

          <div className={styles.field}>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={formData.email}
              onChange={set("email")}
              maxLength={200}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && <span id="email-error" className={styles.error} role="alert">{errors.email}</span>}
          </div>

          <div className={styles.field}>
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              rows={5}
              value={formData.message}
              onChange={set("message")}
              maxLength={2000}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error" : undefined}
            />
            {errors.message && <span id="message-error" className={styles.error} role="alert">{errors.message}</span>}
          </div>

          <button type="submit" className={styles.submit} disabled={status === "loading"}>
            {status === "loading" ? "Sending..." : "Send message"}
          </button>
          <p className={styles.note} role={status === "error" ? "alert" : "status"}>
            {statusMessage || "You can also email me directly using the address above."}
          </p>
        </form>
      </div>
    </section>
  );
}
