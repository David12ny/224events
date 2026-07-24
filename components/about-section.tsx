"use client"

import { useEffect, useRef } from "react"
import { ShieldCheck, Award, Users, Sparkles } from "lucide-react"

const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Reliability",
    description:
      "Consistent on-time arrivals, flawless execution, and dependable teams every single event.",
  },
  {
    icon: Award,
    title: "Professionalism",
    description:
      "Impeccable presentation, refined etiquette, and a commitment to excellence in every interaction.",
  },
  {
    icon: Users,
    title: "Trained Staff",
    description:
      "Every team member is rigorously trained in hospitality, service standards, and event protocol.",
  },
  {
    icon: Sparkles,
    title: "Attention to Detail",
    description:
      "From the first handshake to the final glass cleared — precision defines our work.",
  },
]

export function AboutSection() {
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
        gsap.from(".about-eyebrow, .about-title, .about-lead", {
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
          },
          y: 40,
          opacity: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
        })

        gsap.from(".about-pillar", {
          scrollTrigger: {
            trigger: ".about-pillars",
            start: "top 80%",
          },
          y: 40,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: "power3.out",
        })

        gsap.from(".about-stat", {
          scrollTrigger: {
            trigger: ".about-stats",
            start: "top 85%",
          },
          scale: 0.8,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "back.out(1.5)",
        })
      }, sectionRef)
    })()

    return () => {
      mounted = false
      ctx?.revert()
    }
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 md:py-36 overflow-hidden"
    >
      {/* Parallax-style animated background */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 20% 40%, oklch(0.4 0.12 85 / 0.2) 0%, transparent 60%), radial-gradient(ellipse 60% 50% at 80% 80%, oklch(0.35 0.1 85 / 0.15) 0%, transparent 60%)",
          }}
        />
        {/* Slow floating lines */}
        <div className="absolute top-1/4 left-0 h-px w-full bg-gradient-to-r from-transparent via-gold-400/20 to-transparent" />
        <div className="absolute bottom-1/3 left-0 h-px w-full bg-gradient-to-r from-transparent via-gold-400/10 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20">
          <span className="about-eyebrow inline-block text-xs uppercase tracking-[0.4em] text-gold-400 mb-4">
            About Us
          </span>
          <h2 className="about-title font-serif text-4xl md:text-6xl tracking-tight mb-6 text-balance">
            <span className="text-foreground">The Standard of</span>{" "}
            <span className="text-gradient-gold">Premium Service</span>
          </h2>
          <p className="about-lead text-muted-foreground text-base md:text-lg leading-relaxed text-pretty">
            224 Event Solutions is a premier event staffing agency built on a
            simple promise — to deliver service that feels effortless and looks
            extraordinary. We partner with hosts, planners, and corporations who
            refuse to compromise on quality.
          </p>
        </div>

        {/* Main glass panel */}
        <div className="relative rounded-3xl glass-panel-strong noise-overlay p-8 md:p-12 lg:p-16 mb-16">
          <div className="absolute -top-px left-1/4 right-1/4 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />

          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl text-foreground mb-5 text-balance">
                Every event deserves staff who care as much as you do.
              </h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded on the belief that exceptional service is the invisible
                  thread that ties every great event together, we&apos;ve built a
                  roster of hospitality professionals who bring presence, polish,
                  and precision to every assignment.
                </p>
                <p>
                  From corporate galas and wedding receptions to private
                  dinners and fashion activations — our staff arrive prepared,
                  groomed to perfection, and briefed to fit seamlessly into your
                  vision. We are not simply providing people. We are
                  safeguarding your reputation.
                </p>
              </div>
            </div>

            <div className="about-stats grid grid-cols-2 gap-4 md:gap-6">
              {[
                { value: "500+", label: "Events Staffed" },
                { value: "100%", label: "Satisfaction Rate" },
                { value: "24/7", label: "On-Call Support" },
                { value: "7", label: "Service Categories" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="about-stat rounded-2xl border border-gold-400/20 bg-gold-400/[0.03] p-5 md:p-6 text-center transition-all hover:border-gold-400/50 hover:bg-gold-400/[0.06] hover:-translate-y-1"
                >
                  <div className="font-serif text-3xl md:text-4xl text-gradient-gold mb-1">
                    {s.value}
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pillars */}
        <div className="about-pillars grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {PILLARS.map((p) => {
            const Icon = p.icon
            return (
              <div
                key={p.title}
                className="about-pillar group relative rounded-2xl glass-panel p-6 md:p-7 transition-all duration-500 hover:glass-panel-strong hover:-translate-y-2 hover:glow-gold"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold-400/0 to-gold-400/0 group-hover:from-gold-400/5 transition-colors duration-500" />
                <div className="relative">
                  <div className="inline-flex items-center justify-center h-12 w-12 rounded-xl bg-gradient-to-br from-gold-500/30 to-gold-400/10 border border-gold-400/30 mb-5 group-hover:glow-gold transition-all">
                    <Icon className="h-6 w-6 text-gold-200" />
                  </div>
                  <h4 className="font-serif text-xl text-foreground mb-2">
                    {p.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {p.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
