"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import {
  SERVICE_VISUALS,
  type ServiceKey,
} from "./service-visuals"

type Service = {
  key: ServiceKey
  title: string
  tagline: string
  description: string
  features: string[]
}

const SERVICES: Service[] = [
  {
    key: "waiters",
    title: "Waiters",
    tagline: "Seamless Table Service",
    description:
      "Trained, poised, and attentive — our waiters deliver effortless service with refined etiquette, from intimate dinners to black-tie galas.",
    features: ["Formal service training", "Silver service", "Multi-course events"],
  },
  {
    key: "bartenders",
    title: "Bartenders",
    tagline: "Craft Cocktails, Elevated",
    description:
      "Skilled mixologists who shake, stir, and serve with flair. From classic cocktails to bespoke signature drinks tailored to your event.",
    features: ["Mixology certified", "Signature menus", "Flair service"],
  },
  {
    key: "runners",
    title: "Runners",
    tagline: "Energy in Motion",
    description:
      "The heartbeat of fast-paced service. Our runners keep your event flowing — agile, coordinated, and always two steps ahead.",
    features: ["Fast-paced service", "Back-of-house support", "Event logistics"],
  },
  {
    key: "porters",
    title: "Porters",
    tagline: "Polished & Precise",
    description:
      "Discreet, detail-oriented, and immaculately presented. Our porters handle setup, cleanup, and everything in between with quiet efficiency.",
    features: ["Setup & breakdown", "Guest assistance", "Venue maintenance"],
  },
  {
    key: "hostesses",
    title: "Hostesses",
    tagline: "The First Impression",
    description:
      "Elegant, welcoming, and brand-perfect. Our hostesses greet your guests and set the tone for an unforgettable event.",
    features: ["Guest greeting", "Brand ambassador", "Event coordination"],
  },

  {
    key: "catering",
    title: "Catering Staff",
    tagline: "Kitchen to Table",
    description:
      "Experienced catering professionals who execute your menu flawlessly — from plating and food service to kitchen coordination.",
    features: ["Kitchen support", "Plating & service", "Menu execution"],
  },
]

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const itemsRef = useRef<(HTMLDivElement | null)[]>([])
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    let mounted = true
    let ctx: { revert: () => void } | null = null

      ; (async () => {
        const { gsap } = await import("gsap")
        const { ScrollTrigger } = await import("gsap/ScrollTrigger")
        if (!mounted) return
        gsap.registerPlugin(ScrollTrigger)

        const gsapCtx = gsap.context(() => {
          // Fade-in on heading
          gsap.from(".services-heading > *", {
            scrollTrigger: {
              trigger: ".services-heading",
              start: "top 80%",
            },
            y: 40,
            opacity: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "power3.out",
          })

          // Active item detection via ScrollTriggers on each item
          itemsRef.current.forEach((el, idx) => {
            if (!el) return
            ScrollTrigger.create({
              trigger: el,
              start: "top 60%",
              end: "bottom 40%",
              onEnter: () => setActiveIndex(idx),
              onEnterBack: () => setActiveIndex(idx),
            })

            // Slide-in animation for each panel
            gsap.from(el, {
              scrollTrigger: {
                trigger: el,
                start: "top 80%",
                toggleActions: "play none none reverse",
              },
              x: -60,
              opacity: 0,
              duration: 1,
              ease: "power3.out",
            })
          })
        }, sectionRef)
        ctx = gsapCtx
      })()

    return () => {
      mounted = false
      ctx?.revert()
    }
  }, [])

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-24 md:py-36 overflow-hidden"
    >
      {/* Background decor */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 80% 30%, oklch(0.5 0.15 85 / 0.25) 0%, transparent 60%), radial-gradient(ellipse 50% 40% at 10% 70%, oklch(0.5 0.15 85 / 0.15) 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        <div className="services-heading text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <span className="inline-block text-xs uppercase tracking-[0.4em] text-gold-400 mb-4">
            Our Services
          </span>
          <h2 className="font-serif text-4xl md:text-6xl tracking-tight mb-6 text-balance">
            <span className="text-gradient-gold">Every Role,</span>{" "}
            <span className="text-foreground">Perfected</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed text-pretty">
            From intimate gatherings to large-scale productions, our staff are
            trained to uphold the highest standards of service, presentation, and
            professionalism.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: scrolling list */}
          <div className="flex flex-col gap-6">
            {SERVICES.map((service, idx) => {
              const active = idx === activeIndex
              return (
                <div
                  key={service.key}
                  ref={(el) => {
                    itemsRef.current[idx] = el
                  }}
                  className={cn(
                    "relative rounded-2xl p-6 md:p-8 transition-all duration-700",
                    active
                      ? "glass-panel-strong scale-[1.02] glow-gold"
                      : "glass-panel opacity-70 hover:opacity-100",
                  )}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={cn(
                        "font-serif text-xs uppercase tracking-[0.3em] shrink-0 mt-2 transition-colors",
                        active ? "text-gold-400" : "text-muted-foreground",
                      )}
                    >
                      0{idx + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline gap-3 flex-wrap">
                        <h3
                          className={cn(
                            "font-serif text-2xl md:text-3xl transition-colors",
                            active ? "text-gradient-gold" : "text-foreground",
                          )}
                        >
                          {service.title}
                        </h3>
                        <span className="text-xs italic text-gold-400/80">
                          {service.tagline}
                        </span>
                      </div>
                      <p className="mt-3 text-sm md:text-base leading-relaxed text-muted-foreground text-pretty">
                        {service.description}
                      </p>
                      <ul
                        className={cn(
                          "mt-4 flex flex-wrap gap-2 transition-all duration-500 overflow-hidden",
                          active ? "max-h-40 opacity-100" : "max-h-0 opacity-0",
                        )}
                      >
                        {service.features.map((feat) => (
                          <li
                            key={feat}
                            className="text-[11px] uppercase tracking-wider px-3 py-1 rounded-full border border-gold-400/30 text-gold-200 bg-gold-400/5"
                          >
                            {feat}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Active indicator line */}
                  <span
                    className={cn(
                      "absolute left-0 top-8 bottom-8 w-[2px] rounded-full bg-gradient-to-b from-transparent via-gold-400 to-transparent transition-opacity duration-500",
                      active ? "opacity-100" : "opacity-0",
                    )}
                  />
                </div>
              )
            })}
          </div>

          {/* Right: sticky morphing visual */}
          <div className="hidden lg:block">
            <div className="sticky top-32">
              <div className="relative aspect-square max-w-lg mx-auto">
                {/* Outer decorative ring */}
                <div
                  className="absolute inset-0 rounded-full border border-gold-400/15 animate-[spin_50s_linear_infinite]"
                  style={{ margin: "-20px" }}
                />
                <div
                  className="absolute inset-0 rounded-full border border-gold-400/10 animate-[spin_40s_linear_infinite_reverse]"
                  style={{ margin: "-40px" }}
                />

                {/* Glass plate behind visual */}
                <div className="absolute inset-0 rounded-[2.5rem] glass-panel-strong noise-overlay" />

                {/* Visual stack - crossfading */}
                <div className="absolute inset-0 p-8">
                  {SERVICES.map((service, idx) => {
                    const Visual = SERVICE_VISUALS[service.key]
                    const active = idx === activeIndex
                    return (
                      <div
                        key={service.key}
                        className={cn(
                          "absolute inset-0 p-8 flex items-center justify-center transition-all duration-1000 ease-out",
                          active
                            ? "opacity-100 scale-100 translate-y-0"
                            : idx < activeIndex
                              ? "opacity-0 scale-95 -translate-y-6"
                              : "opacity-0 scale-95 translate-y-6",
                        )}
                        aria-hidden={!active}
                      >
                        <Visual active={active} />
                      </div>
                    )
                  })}
                </div>

                {/* Caption */}
                <div className="absolute left-1/2 -translate-x-1/2 -bottom-6 whitespace-nowrap">
                  <div className="glass-panel-strong rounded-full px-6 py-2">
                    <span className="font-serif text-lg text-gradient-gold">
                      {SERVICES[activeIndex].title}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile: inline visual per service */}
          <div className="lg:hidden fixed bottom-4 right-4 z-20 pointer-events-none">
            {/* We show per-card visuals inline on mobile through a small preview */}
          </div>
        </div>
      </div>
    </section>
  )
}
