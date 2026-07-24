"use client"

import Image from "next/image"
import { Instagram, Mail, MessageCircle } from "lucide-react"

const INSTAGRAM =
  "https://www.instagram.com/224eventssolutions?igsh=MWFlbnB4ZDVmbHd3OQ=="
const TIKTOK =
  "https://www.tiktok.com/@224eventssolutions?_r=1&_t=ZS-95byznA8ari"
const EMAIL = "mailto:224eventssolutions@gmail.com"
const WHATSAPP = `https://wa.me/27678918480?text=${encodeURIComponent(
  "Hello, I would like to enquire about your event staffing services.",
)}`

// TikTok icon
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M19.321 5.562a5.124 5.124 0 0 1-3.414-1.267 5.124 5.124 0 0 1-1.537-2.723V1h-3.246v13.85a3.1 3.1 0 1 1-2.185-2.96V8.56a6.34 6.34 0 1 0 5.431 6.274V8.267a8.353 8.353 0 0 0 4.95 1.594V6.635a5.169 5.169 0 0 1-.001-1.073z" />
  </svg>
)

export function SiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative pt-20 pb-10 overflow-hidden">
      {/* Animated divider */}
      <div className="absolute top-0 left-0 right-0 h-px">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-400/60 to-transparent animate-shimmer" />
      </div>

      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 100%, oklch(0.4 0.14 85 / 0.18) 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="relative h-12 w-12 rounded-full overflow-hidden ring-1 ring-gold-400/40 glow-gold">
                <Image
                  src="/224-logo.jpeg"
                  alt="224 Event Solutions Logo"
                  fill
                  sizes="48px"
                  className="object-cover scale-110"
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-serif text-xl text-gradient-gold tracking-wide">
                  224 Event Solutions
                </span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                  Leo Kesho &middot; Pour Toujours
                </span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground max-w-sm">
              Today, tomorrow, forever events. Premier staffing for
              unforgettable occasions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-gold-400 mb-5">
              Explore
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Services", href: "#services" },
                { label: "About", href: "#about" },
                { label: "Book Now", href: "#booking" },
                { label: "Contact", href: "#contact" },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-muted-foreground hover:text-gold-400 transition-colors relative inline-block group"
                  >
                    {l.label}
                    <span className="absolute left-0 right-0 -bottom-0.5 h-px bg-gold-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.3em] text-gold-400 mb-5">
              Connect
            </h4>
            <div className="flex items-center gap-3">
              {[
                {
                  href: INSTAGRAM,
                  label: "Instagram",
                  Icon: Instagram,
                },
                {
                  href: TIKTOK,
                  label: "TikTok",
                  Icon: TikTokIcon,
                },
                {
                  href: EMAIL,
                  label: "Email",
                  Icon: Mail,
                },
                {
                  href: WHATSAPP,
                  label: "WhatsApp",
                  Icon: MessageCircle,
                },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={label}
                  className="group relative h-11 w-11 rounded-full glass-panel flex items-center justify-center text-muted-foreground hover:text-gold-400 hover:border-gold-400/60 transition-all duration-500 hover:-translate-y-1 hover:glow-gold"
                >
                  <Icon className="h-[18px] w-[18px] transition-transform group-hover:scale-110" />
                </a>
              ))}
            </div>
            <p className="mt-6 text-xs text-muted-foreground leading-relaxed">
              Follow us for behind-the-scenes from our latest events.
            </p>
          </div>
        </div>

        {/* Animated divider */}
        <div className="relative h-px mb-8 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-border to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-400/40 to-transparent animate-shimmer" />
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            &copy; {year} 224 Event Solutions. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400 animate-pulse" />
            <span className="uppercase tracking-[0.25em]">
              Today &middot; Tomorrow &middot; Forever Events
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}
