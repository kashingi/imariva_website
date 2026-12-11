"use client"

import { useState, type FormEvent } from "react"
import { SITE_CONFIG } from "@/lib/site-config"

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [waUrl, setWaUrl] = useState<string | null>(null)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get("name") || "").trim()
    const email = String(formData.get("email") || "").trim()
    const company = String(formData.get("company") || "").trim()
    const message = String(formData.get("message") || "").trim()

    const subject = encodeURIComponent(
      company ? `IMARIVA Inquiry from ${name} (${company})` : `IMARIVA Inquiry from ${name}`,
    )
    const bodyLines = [
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : null,
      "",
      message,
    ].filter((line): line is string => line !== null)

    const body = encodeURIComponent(bodyLines.join("\n"))
    const mailtoHref = `mailto:${SITE_CONFIG.contact.email}?subject=${subject}&body=${body}`
    const whatsappHref = `https://wa.me/${SITE_CONFIG.contact.primaryWhatsApp}?text=${encodeURIComponent(
      `Hello IMARIVA, my name is ${name}${company ? ` (${company})` : ""}. ${message}`,
    )}`

    setWaUrl(whatsappHref)
    setSubmitted(true)
    window.location.href = mailtoHref
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-card p-7 shadow-sm" aria-label="Contact form">
      <div className="grid gap-5">
        <div className="grid gap-2">
          <label htmlFor="name" className="text-sm font-medium text-navy">
            Full name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            className="rounded-md border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/40"
            placeholder="Jane Wanjiru"
          />
        </div>
        <div className="grid gap-2">
          <label htmlFor="email" className="text-sm font-medium text-navy">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            className="rounded-md border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/40"
            placeholder="you@company.co.ke"
          />
        </div>
        <div className="grid gap-2">
          <label htmlFor="company" className="text-sm font-medium text-navy">
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            className="rounded-md border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/40"
            placeholder="Your business name"
          />
        </div>
        <div className="grid gap-2">
          <label htmlFor="message" className="text-sm font-medium text-navy">
            How can we help?
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            className="resize-none rounded-md border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus-visible:border-gold focus-visible:ring-2 focus-visible:ring-gold/40"
            placeholder="Tell us a little about your team and what you're looking for."
          />
        </div>
        <button
          type="submit"
          className="rounded-md bg-navy px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-deep"
        >
          Send message
        </button>

        {submitted && (
          <p className="rounded-md border border-gold/40 bg-gold/10 px-3.5 py-2.5 text-xs leading-relaxed text-navy" role="status">
            Your email app should open with your message to {SITE_CONFIG.contact.email}. Prefer instant chat?{" "}
            {waUrl && (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline hover:text-gold"
              >
                Send directly on WhatsApp
              </a>
            )}
            .
          </p>
        )}
      </div>
    </form>
  )
}
