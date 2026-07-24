"use client"

import { useEffect, useRef, useState } from "react"
import {
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  Sparkles,
  Users,
  MessageSquare,
  Send,
  Loader2,
  CheckCircle2,
} from "lucide-react"
import { cn } from "@/lib/utils"

type FormState = {
  fullName: string
  email: string
  phone: string
  eventDate: string
  eventLocation: string
  eventType: string
  serviceRequired: string
  staffCount: string
  message: string
  company: string // honeypot
}

const INITIAL: FormState = {
  fullName: "",
  email: "",
  phone: "",
  eventDate: "",
  eventLocation: "",
  eventType: "",
  serviceRequired: "",
  staffCount: "",
  message: "",
  company: "",
}

const SERVICE_OPTIONS = [
  "Waiters",
  "Bartenders",
  "Runners",
  "Porters",
  "Hostesses",
  "Catering Staff",
  "Mixed Team",
]

const EVENT_TYPES = [
  "Private Dinner",
  "Wedding",
  "Corporate Event",
  "Gala / Fundraiser",
  "Cocktail Party",
  "Fashion / Brand Activation",
  "Product Launch",
  "Other",
]

export function BookingSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [form, setForm] = useState<FormState>(INITIAL)
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  )
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const startTimeRef = useRef<number>(Date.now())

  useEffect(() => {
    startTimeRef.current = Date.now()
  }, [])

  useEffect(() => {
    let mounted = true
    let ctx: { revert: () => void } | null = null
      ; (async () => {
        const { gsap } = await import("gsap")
        const { ScrollTrigger } = await import("gsap/ScrollTrigger")
        if (!mounted) return
        gsap.registerPlugin(ScrollTrigger)

        ctx = gsap.context(() => {
          gsap.fromTo(
            ".booking-eyebrow, .booking-title, .booking-lead",
            { y: 40, opacity: 0 },
            {
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 90%",
                toggleActions: "play none none none",
                once: true,
              },
              y: 0,
              opacity: 1,
              duration: 0.9,
              stagger: 0.12,
              ease: "power3.out",
              immediateRender: false,
            },
          )

          gsap.fromTo(
            ".booking-panel",
            { y: 60, opacity: 0 },
            {
              scrollTrigger: {
                trigger: ".booking-panel",
                start: "top 95%",
                toggleActions: "play none none none",
                once: true,
              },
              y: 0,
              opacity: 1,
              duration: 1,
              ease: "power3.out",
              immediateRender: false,
            },
          )

          gsap.fromTo(
            ".booking-field",
            { y: 20, opacity: 0 },
            {
              scrollTrigger: {
                trigger: ".booking-panel",
                start: "top 95%",
                toggleActions: "play none none none",
                once: true,
              },
              y: 0,
              opacity: 1,
              duration: 0.6,
              stagger: 0.06,
              ease: "power2.out",
              immediateRender: false,
            },
          )
          ScrollTrigger.refresh()
        }, sectionRef)
      })()
    return () => {
      mounted = false
      ctx?.revert()
    }
  }, [])

  const update = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const resetForm = () => {
    setForm(INITIAL)
    setStatus("idle")
    setErrorMsg(null)
    startTimeRef.current = Date.now()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg(null)

    // Spam: form submitted too quickly (less than 2s)
    if (Date.now() - startTimeRef.current < 2000) {
      setErrorMsg("Please take a moment to review your submission.")
      return
    }

    setStatus("loading")
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Something went wrong.")
      }
      setStatus("success")
    } catch (err) {
      setStatus("error")
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
      )
    }
  }

  return (
    <section
      id="booking"
      ref={sectionRef}
      className="relative py-24 md:py-36 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-40 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 30%, oklch(0.4 0.14 85 / 0.25) 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-6 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="booking-eyebrow inline-block text-xs uppercase tracking-[0.4em] text-gold-400 mb-4">
            Book Your Event
          </span>
          <h2 className="booking-title font-serif text-4xl md:text-6xl tracking-tight mb-6 text-balance">
            <span className="text-gradient-gold">Reserve</span>{" "}
            <span className="text-foreground">Our Team</span>
          </h2>
          <p className="booking-lead text-muted-foreground text-base md:text-lg leading-relaxed text-pretty">
            Share your event details and our team will respond within 24 hours
            with availability, pricing, and a tailored proposal.
          </p>
        </div>

        <div className="booking-panel relative rounded-3xl glass-panel-strong noise-overlay p-6 md:p-10 lg:p-12">
          {/* Gold accent line */}
          <div className="absolute -top-px left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />

          {/* Success overlay */}
          <div
            className={cn(
              "absolute inset-0 rounded-3xl flex items-center justify-center z-20 transition-all duration-700",
              status === "success"
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none",
            )}
          >
            <div className="absolute inset-0 rounded-3xl glass-panel-strong backdrop-blur-2xl" />
            <div className="relative text-center p-8 max-w-md">
              <div
                className={cn(
                  "relative mx-auto h-20 w-20 mb-6 transition-all duration-700",
                  status === "success" ? "scale-100 rotate-0" : "scale-0 rotate-180",
                )}
              >
                <div className="absolute inset-0 rounded-full bg-gold-400/30 blur-2xl animate-pulse" />
                <div className="relative h-full w-full rounded-full bg-gradient-to-br from-gold-500 to-gold-400 flex items-center justify-center glow-gold-strong">
                  <CheckCircle2 className="h-10 w-10 text-primary-foreground" />
                </div>
              </div>
              <h3 className="font-serif text-3xl text-gradient-gold mb-3">
                Request Received
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Thank you, {form.fullName || "friend"}. We&apos;ve received your
                booking enquiry and will be in touch shortly to confirm details.
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="rounded-full px-6 py-2.5 text-sm font-medium glass-panel hover:glass-panel-strong text-foreground border border-gold-400/30 transition-all hover:border-gold-400/70"
              >
                Submit another enquiry
              </button>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className={cn(
              "grid grid-cols-1 md:grid-cols-2 gap-5 transition-opacity duration-500",
              status === "success" && "opacity-0",
            )}
          >
            {/* Honeypot */}
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={form.company}
              onChange={(e) => update("company", e.target.value)}
              className="absolute opacity-0 pointer-events-none h-0 w-0"
            />

            <FormField
              icon={User}
              label="Full Name"
              required
              value={form.fullName}
              onChange={(v) => update("fullName", v)}
              type="text"
              placeholder="Jane Doe"
            />
            <FormField
              icon={Mail}
              label="Email Address"
              required
              type="email"
              value={form.email}
              onChange={(v) => update("email", v)}
              placeholder="jane@example.com"
            />
            <FormField
              icon={Phone}
              label="Phone Number"
              required
              type="tel"
              value={form.phone}
              onChange={(v) => update("phone", v)}
              placeholder="+27 XX XXX XXXX"
            />
            <FormField
              icon={Calendar}
              label="Event Date"
              required
              type="date"
              value={form.eventDate}
              onChange={(v) => update("eventDate", v)}
            />
            <FormField
              icon={MapPin}
              label="Event Location"
              required
              type="text"
              value={form.eventLocation}
              onChange={(v) => update("eventLocation", v)}
              placeholder="City / Venue"
              className="md:col-span-2"
            />
            <SelectField
              icon={Sparkles}
              label="Type of Event"
              required
              value={form.eventType}
              onChange={(v) => update("eventType", v)}
              options={EVENT_TYPES}
              placeholder="Select event type"
            />
            <SelectField
              icon={Users}
              label="Service Required"
              required
              value={form.serviceRequired}
              onChange={(v) => update("serviceRequired", v)}
              options={SERVICE_OPTIONS}
              placeholder="Select service"
            />
            <FormField
              icon={Users}
              label="Number of Staff Needed"
              required
              type="number"
              min="1"
              value={form.staffCount}
              onChange={(v) => update("staffCount", v)}
              placeholder="e.g. 8"
              className="md:col-span-2"
            />
            <FormField
              icon={MessageSquare}
              label="Message"
              textarea
              value={form.message}
              onChange={(v) => update("message", v)}
              placeholder="Tell us about your event — theme, timing, specific requirements..."
              className="md:col-span-2"
            />

            {errorMsg && (
              <div className="md:col-span-2 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive-foreground">
                {errorMsg}
              </div>
            )}

            <div className="md:col-span-2 flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <p className="text-xs text-muted-foreground">
                By submitting, you agree to be contacted by our team. We never
                share your information.
              </p>
              <button
                type="submit"
                disabled={status === "loading"}
                className="booking-field group relative inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-medium uppercase tracking-wider bg-gradient-to-r from-gold-500 to-gold-400 text-primary-foreground overflow-hidden transition-all duration-500 hover:glow-gold-strong hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Enquiry</span>
                    <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

/* ---------- Field components ---------- */

type FieldBase = {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
  onChange: (v: string) => void
  required?: boolean
  placeholder?: string
  className?: string
}

function FormField({
  icon: Icon,
  label,
  value,
  onChange,
  required,
  placeholder,
  type = "text",
  textarea,
  className,
  min,
}: FieldBase & {
  type?: string
  textarea?: boolean
  min?: string
}) {
  return (
    <div className={cn("booking-field relative", className)}>
      <label className="block text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
        {label}
        {required && <span className="text-gold-400 ml-1">*</span>}
      </label>
      <div className="relative group">
        <Icon className="absolute left-4 top-4 h-4 w-4 text-muted-foreground group-focus-within:text-gold-400 transition-colors" />
        {textarea ? (
          <textarea
            required={required}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            rows={4}
            className="w-full rounded-xl border border-border bg-input/40 backdrop-blur-sm pl-11 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-gold-400/60 focus:bg-input/60 transition-all resize-none"
          />
        ) : (
          <input
            required={required}
            type={type}
            min={min}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full rounded-xl border border-border bg-input/40 backdrop-blur-sm pl-11 pr-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-gold-400/60 focus:bg-input/60 transition-all [color-scheme:dark]"
          />
        )}
      </div>
    </div>
  )
}

function SelectField({
  icon: Icon,
  label,
  value,
  onChange,
  required,
  placeholder,
  options,
  className,
}: FieldBase & { options: string[] }) {
  return (
    <div className={cn("booking-field relative", className)}>
      <label className="block text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
        {label}
        {required && <span className="text-gold-400 ml-1">*</span>}
      </label>
      <div className="relative group">
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-gold-400 transition-colors z-10" />
        <select
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full appearance-none rounded-xl border border-border bg-input/40 backdrop-blur-sm pl-11 pr-10 py-3 text-sm text-foreground focus:outline-none focus:border-gold-400/60 focus:bg-input/60 transition-all cursor-pointer"
        >
          <option value="" disabled className="bg-background">
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt} value={opt} className="bg-background">
              {opt}
            </option>
          ))}
        </select>
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <svg
            width="12"
            height="8"
            viewBox="0 0 12 8"
            fill="none"
            className="text-muted-foreground group-focus-within:text-gold-400 transition-colors"
          >
            <path
              d="M1 1L6 6L11 1"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}
