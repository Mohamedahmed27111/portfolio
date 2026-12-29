"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { siteEmail } from "@/lib/site";

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

type FormErrors = Partial<Record<keyof ContactFormData, string>>;

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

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

  const field = (key: keyof ContactFormData) => ({
    id: key,
    value: formData[key],
    onChange: set(key),
    "aria-invalid": !!errors[key],
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });

  const error = (key: keyof ContactFormData) =>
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
          <input type="text" autoComplete="name" maxLength={100} {...field("name")} />
          {error("name")}
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input type="email" autoComplete="email" maxLength={200} {...field("email")} />
          {error("email")}
        </div>
        <div>
          <label htmlFor="message">Message</label>
          <textarea rows={5} maxLength={2000} {...field("message")} />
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
