"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { contactLimits, validateContact, type ContactData, type ContactErrors } from "@/lib/contact";
import { siteEmail } from "@/lib/site";

const emptyForm: ContactData = { name: "", email: "", message: "" };

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactData>(emptyForm);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const validate = (): boolean => {
    const next = validateContact(formData);
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  // The server cannot send right now, so hand the message to the visitor's mail app.
  // The fields stay filled in case no mail app opens.
  const openMailtoFallback = () => {
    const subject = encodeURIComponent(`Portfolio contact from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`);
    window.location.href = `mailto:${siteEmail}?subject=${subject}&body=${body}`;
    setStatus("idle");
    setStatusMessage(`Your email app should open with the message ready. If it doesn't, copy your message and email ${siteEmail}.`);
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
      setFormData(emptyForm);
    } catch {
      setStatus("error");
      setStatusMessage("We couldn't reach the contact service. Please try again or email me directly.");
    }
  };

  const set = (key: keyof ContactData) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { value } = e.target;
    setFormData((current) => ({ ...current, [key]: value }));
  };

  const field = (key: keyof ContactData) => ({
    id: key,
    value: formData[key],
    onChange: set(key),
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });

  const error = (key: keyof ContactData) =>
    errors[key] && (
      <span id={`${key}-error`} className="err" role="alert">
        {errors[key]}
      </span>
    );

  return (
    <details className="write">
      <summary>Or write to me here</summary>
      <form onSubmit={handleSubmit} noValidate>
        <div className="trap" aria-hidden="true">
          <label htmlFor="website">Leave this field empty</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <div>
          <label htmlFor="name">Name</label>
          <input type="text" autoComplete="name" maxLength={contactLimits.nameMax} {...field("name")} />
          {error("name")}
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input type="email" autoComplete="email" maxLength={contactLimits.emailMax} {...field("email")} />
          {error("email")}
        </div>
        <div>
          <label htmlFor="message">Message</label>
          <textarea rows={5} maxLength={contactLimits.messageMax} {...field("message")} />
          {error("message")}
        </div>
        <button type="submit" className="btn solid" disabled={status === "loading"}>
          {status === "loading" ? "Sending..." : "Send message"}
        </button>
        <p className="note" role={status === "error" ? "alert" : "status"}>
          {statusMessage}
        </p>
      </form>
    </details>
  );
}
