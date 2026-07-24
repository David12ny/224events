"use client"

import { useEffect, useRef } from "react"
import { Mail, MessageCircle, MapPin, Phone } from "lucide-react"

const WHATSAPP_NUMBERS = [
  { display: "+27 67 891 8480", raw: "27678918480" },
  { display: "+27 73 662 0057", raw: "27736620057" },
  { display: "+27 65 112 8472", raw: "27651128472" },
]

const WA_MESSAGE = encodeURIComponent(
  "Hello, I would like to enquire about your event staffing services.",
)

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    let mounted = true
    let ctx: { revert: () => void } | null = null
    ;(async () => {
      const { gsap } = await import("gsap")
      const { ScrollTrigger } = await import("gsap/ScrollTrigger")
      if (!mounted) return
      gsap.registerPlugin(ScrollTrigger)

      ctx = gsap.context(() => {
        gsap.fromTo(
          ".contact-title, .contact-lead",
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
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            immediateRender: false,
          },
        )
        gsap.fromTo(
          ".contact-card",
          { y: 40, opacity: 0 },
          {
            scrollTrigger: {
              trigger: ".contact-grid",
              start: "top 95%",
              toggleActions: "play none none none",
              once: true,
            },
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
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

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 md:py-36 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 30% 50%, oklch(0.35 0.1 85 / 0.18) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 80% 50%, oklch(0.35 0.1 85 / 0.15) 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-20">
          <span className="inline-block text-xs uppercase tracking-[0.4em] text-gold-400 mb-4">
            Get In Touch
          </span>
          <h2 className="contact-title font-serif text-4xl md:text-6xl tracking-tight mb-6 text-balance">
            <span className="text-foreground">Let&apos;s Create</span>{" "}
            <span className="text-gradient-gold">Something Memorable</span>
          </h2>
          <p className="contact-lead text-muted-foreground text-base md:text-lg leading-relaxed text-pretty">
            Reach out directly via email, WhatsApp, or visit us. We respond
            within hours, not days.
          </p>
        </div>

        <div className="contact-grid grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {/* Email */}
          <a
            href="mailto:224eventssolutions@gmail.com"
            className="contact-card group relative rounded-2xl glass-panel p-8 transition-all duration-500 hover:glass-panel-strong hover:-translate-y-2 hover:glow-gold"
          >
            <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br from-gold-500/30 to-gold-400/10 border border-gold-400/30 mb-5 group-hover:glow-gold transition-all">
              <Mail className="h-5 w-5 text-gold-200" />
            </div>
            <h3 className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">
              Email
            </h3>
            <p className="font-serif text-lg md:text-xl text-foreground break-all group-hover:text-gradient-gold transition-all">
              224eventssolutions@gmail.com
            </p>
            <span className="absolute bottom-6 right-6 text-[10px] uppercase tracking-[0.2em] text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
              Send message →
            </span>
          </a>

          {/* WhatsApp */}
          <div className="contact-card relative rounded-2xl glass-panel p-8 transition-all duration-500 hover:glass-panel-strong hover:-translate-y-2 hover:glow-gold group">
            <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br from-gold-500/30 to-gold-400/10 border border-gold-400/30 mb-5 group-hover:glow-gold transition-all">
              <MessageCircle className="h-5 w-5 text-gold-200" />
            </div>
            <h3 className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">
              WhatsApp
            </h3>
            <ul className="space-y-2">
              {WHATSAPP_NUMBERS.map((n) => (
                <li key={n.raw}>
                  <a
                    href={`https://wa.me/${n.raw}?text=${WA_MESSAGE}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm md:text-base text-foreground hover:text-gradient-gold transition-all"
                  >
                    <Phone className="h-3.5 w-3.5 text-gold-400" />
                    {n.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Location */}
          <a
            href="https://www.google.com/maps/search/?api=1&query=50+Ashford+Road"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card group relative rounded-2xl glass-panel p-8 transition-all duration-500 hover:glass-panel-strong hover:-translate-y-2 hover:glow-gold"
          >
            <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br from-gold-500/30 to-gold-400/10 border border-gold-400/30 mb-5 group-hover:glow-gold transition-all">
              <MapPin className="h-5 w-5 text-gold-200" />
            </div>
            <h3 className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">
              Location
            </h3>
            <p className="font-serif text-lg md:text-xl text-foreground group-hover:text-gradient-gold transition-all">
              50 Ashford Road
            </p>
            <span className="absolute bottom-6 right-6 text-[10px] uppercase tracking-[0.2em] text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
              View on map →
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
