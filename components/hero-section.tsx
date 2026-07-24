"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { ArrowRight, MessageCircle, Mouse } from "lucide-react"

export function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = (canvas.width = canvas.offsetWidth)
    let height = (canvas.height = canvas.offsetHeight)
    let rafId = 0

    const particles: {
      x: number
      y: number
      vx: number
      vy: number
      size: number
      life: number
      maxLife: number
      hue: number
    }[] = []

    const PARTICLE_COUNT = Math.min(80, Math.floor((width * height) / 22000))

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: -Math.random() * 0.3 - 0.05,
        size: Math.random() * 1.6 + 0.4,
        life: Math.random() * 200,
        maxLife: Math.random() * 300 + 200,
        hue: 40 + Math.random() * 20,
      })
    }

    const resize = () => {
      width = canvas.width = canvas.offsetWidth
      height = canvas.height = canvas.offsetHeight
    }
    window.addEventListener("resize", resize)

    const animate = () => {
      ctx.clearRect(0, 0, width, height)

      // Soft gradient glow at center
      const grad = ctx.createRadialGradient(
        width / 2,
        height * 0.55,
        0,
        width / 2,
        height * 0.55,
        width * 0.6,
      )
      grad.addColorStop(0, "rgba(220, 170, 60, 0.06)")
      grad.addColorStop(1, "rgba(0,0,0,0)")
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        p.life += 1

        if (p.life > p.maxLife || p.y < -20) {
          p.x = Math.random() * width
          p.y = height + 20
          p.life = 0
          p.maxLife = Math.random() * 300 + 200
        }

        const alpha =
          Math.sin((p.life / p.maxLife) * Math.PI) * 0.9

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `hsla(${p.hue}, 80%, 65%, ${alpha})`
        ctx.shadowBlur = 12
        ctx.shadowColor = `hsla(${p.hue}, 90%, 60%, ${alpha * 0.8})`
        ctx.fill()
      })
      ctx.shadowBlur = 0

      rafId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener("resize", resize)
    }
  }, [])

  useEffect(() => {
    let mounted = true
    ;(async () => {
      const { gsap } = await import("gsap")
      if (!mounted) return
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } })
      tl.from(".hero-logo", { scale: 0.6, opacity: 0, duration: 1.2 })
        .from(
          ".hero-eyebrow",
          { y: 30, opacity: 0, duration: 0.8 },
          "-=0.6",
        )
        .from(
          ".hero-title-line",
          { y: 60, opacity: 0, duration: 1.0, stagger: 0.15 },
          "-=0.4",
        )
        .from(
          ".hero-desc",
          { y: 30, opacity: 0, duration: 0.8 },
          "-=0.5",
        )
        .from(
          ".hero-cta",
          { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 },
          "-=0.4",
        )
        .from(
          ".hero-scroll",
          { opacity: 0, duration: 0.8 },
          "-=0.3",
        )
    })()
    return () => {
      mounted = false
    }
  }, [])

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-black-900 via-black-800 to-background" />

      {/* Radial glow */}
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 60%, oklch(0.35 0.12 85 / 0.25) 0%, transparent 60%)",
        }}
      />

      {/* Particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      />

      {/* Light streaks */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        <div
          className="absolute top-1/4 left-0 h-[2px] w-[40%] bg-gradient-to-r from-transparent via-gold-400/60 to-transparent animate-light-streak"
          style={{ animationDelay: "0s" }}
        />
        <div
          className="absolute top-2/3 left-0 h-[2px] w-[30%] bg-gradient-to-r from-transparent via-gold-200/40 to-transparent animate-light-streak"
          style={{ animationDelay: "3s" }}
        />
        <div
          className="absolute top-1/2 left-0 h-[1px] w-[50%] bg-gradient-to-r from-transparent via-gold-400/30 to-transparent animate-light-streak"
          style={{ animationDelay: "5.5s" }}
        />
      </div>

      {/* Decorative ring behind logo */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[60%] w-[520px] h-[520px] max-w-[90vw] max-h-[90vw] pointer-events-none opacity-40">
        <div className="absolute inset-0 rounded-full border border-gold-400/20 animate-[spin_40s_linear_infinite]" />
        <div className="absolute inset-6 rounded-full border border-gold-400/15 animate-[spin_30s_linear_infinite_reverse]" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 md:px-8 py-28 md:py-32 text-center">
        <div className="hero-logo relative mx-auto h-24 w-24 md:h-28 md:w-28 mb-8 md:mb-10">
          <div className="absolute inset-0 rounded-full bg-gold-400/20 blur-2xl animate-pulse" />
          <div className="relative h-full w-full rounded-full overflow-hidden ring-2 ring-gold-400/50 glow-gold-strong">
            <Image
              src="/224-logo.jpeg"
              alt="224 Event Solutions"
              fill
              sizes="112px"
              className="object-cover scale-110"
              priority
            />
          </div>
        </div>

        <div className="hero-eyebrow inline-flex items-center gap-2 rounded-full glass-panel px-4 py-1.5 mb-8">
          <span className="h-1.5 w-1.5 rounded-full bg-gold-400 animate-pulse" />
          <span className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Leo Kesho &middot; Pour Toujours
          </span>
        </div>

        <h1
          ref={headingRef}
          className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight mb-6 text-balance"
        >
          <span className="hero-title-line block text-gradient-gold text-shadow-gold animate-shimmer">
            224 Event Solutions
          </span>
          <span className="hero-title-line block text-foreground/90 text-3xl sm:text-4xl md:text-5xl lg:text-6xl mt-4 font-light">
            Professional Event Staffing
          </span>
          <span className="hero-title-line block text-foreground/70 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light italic">
            You Can Trust
          </span>
        </h1>

        <p className="hero-desc mx-auto max-w-2xl text-base md:text-lg leading-relaxed text-muted-foreground mb-10 text-pretty">
          We supply trained waiters, bartenders, runners, porters, hostesses, models,
          and catering staff for private and corporate events. Elevated service,
          every occasion.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#booking"
            onClick={(e) => handleScroll(e, "#booking")}
            className="hero-cta group relative inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-medium uppercase tracking-wider bg-gradient-to-r from-gold-500 to-gold-400 text-primary-foreground overflow-hidden transition-all duration-500 hover:glow-gold-strong hover:scale-105"
          >
            <span className="relative z-10">Book Now</span>
            <ArrowRight className="relative z-10 h-4 w-4 transition-transform group-hover:translate-x-1" />
            <span className="absolute inset-0 bg-gradient-to-r from-gold-400 to-gold-200 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </a>

          <a
            href="#contact"
            onClick={(e) => handleScroll(e, "#contact")}
            className="hero-cta group relative inline-flex items-center gap-2 rounded-full px-8 py-4 text-sm font-medium uppercase tracking-wider glass-panel hover:glass-panel-strong text-foreground transition-all duration-500 hover:scale-105 hover:border-gold-400/60"
          >
            <MessageCircle className="h-4 w-4 text-gold-400" />
            <span>Contact Us</span>
          </a>
        </div>

        {/* Scroll indicator */}
        <a
          href="#services"
          onClick={(e) => handleScroll(e, "#services")}
          className="hero-scroll absolute left-1/2 -translate-x-1/2 bottom-8 md:bottom-10 flex flex-col items-center gap-2 text-muted-foreground hover:text-gold-400 transition-colors"
          aria-label="Scroll to services"
        >
          <Mouse className="h-5 w-5" />
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <span className="h-10 w-px bg-gradient-to-b from-gold-400/60 to-transparent animate-scroll-bounce" />
        </a>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-b from-transparent to-background pointer-events-none" />
    </section>
  )
}
