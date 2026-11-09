"use client";

import { useState, FormEvent } from "react";
import styles from "./Contact.module.scss";

interface FormData {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

const links = [
  { label: "Email", value: "mohamedahmed27169@gmail.com", href: "mailto:mohamedahmed27169@gmail.com" },
  { label: "Phone", value: "+20 100 659 0914", href: "tel:+201006590914" },
  { label: "LinkedIn", value: "mohamed-ahmed-1b036527b", href: "https://www.linkedin.com/in/mohamed-ahmed-1b036527b/" },
  { label: "GitHub", value: "Mohamedahmed27111", href: "https://github.com/Mohamedahmed27111" },
];

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [opened, setOpened] = useState(false);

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const subject = encodeURIComponent(`Portfolio contact from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`);
    window.location.href = `mailto:mohamedahmed27169@gmail.com?subject=${subject}&body=${body}`;
    setOpened(true);
    setFormData({ name: "", email: "", message: "" });
  };

  const set = (key: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData({ ...formData, [key]: e.target.value });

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
                <a
                  href={l.href}
                  className="ulink"
                  {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {l.value}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form className={styles.form} onSubmit={handleSubmit} noValidate data-reveal="pop" style={{ "--i": 1 } as React.CSSProperties}>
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
            {errors.name && <span id="name-error" className={styles.error}>{errors.name}</span>}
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
            {errors.email && <span id="email-error" className={styles.error}>{errors.email}</span>}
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
            {errors.message && <span id="message-error" className={styles.error}>{errors.message}</span>}
          </div>

          <button type="submit" className={styles.submit}>
            Open in email app
          </button>
          <p className={styles.note} role="status">
            {opened
              ? "Your email app should open with the message ready to send."
              : "This opens your email app with the message filled in."}
          </p>
        </form>
      </div>
    </section>
  );
}
