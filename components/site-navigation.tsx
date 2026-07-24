"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About" },
  { href: "#booking", label: "Book" },
  { href: "#contact", label: "Contact" },
]

export function SiteNavigation() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled ? "py-3" : "py-5",
        )}
      >
        <div
          className={cn(
            "mx-auto max-w-7xl px-4 md:px-8 transition-all duration-500",
            scrolled && "px-2 md:px-4",
          )}
        >
          <nav
            className={cn(
              "flex items-center justify-between rounded-2xl transition-all duration-500",
              scrolled
                ? "glass-panel-strong px-4 md:px-6 py-3"
                : "px-2 md:px-4 py-3",
            )}
            aria-label="Main navigation"
          >
            <a
              href="#home"
              onClick={(e) => handleClick(e, "#home")}
              className="flex items-center gap-3 group"
              aria-label="224 Event Solutions Home"
            >
              <div className="relative h-10 w-10 md:h-11 md:w-11 rounded-full overflow-hidden ring-1 ring-gold-400/40 group-hover:ring-gold-400/80 transition-all group-hover:glow-gold">
                <Image
                  src="/224-logo.jpeg"
                  alt="224 Event Solutions Logo"
                  fill
                  sizes="44px"
                  className="object-cover scale-110"
                  priority
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-serif text-base md:text-lg text-gradient-gold tracking-wide">
                  224
                </span>
                <span className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Event Solutions
                </span>
              </div>
            </a>

            {/* Desktop links */}
            <ul className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleClick(e, link.href)}
                    className="relative px-4 py-2 text-sm uppercase tracking-wider text-foreground/80 hover:text-foreground transition-colors group"
                  >
                    {link.label}
                    <span className="absolute left-4 right-4 bottom-1 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#booking"
              onClick={(e) => handleClick(e, "#booking")}
              className="hidden md:inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium bg-gradient-to-r from-gold-500 to-gold-400 text-primary-foreground hover:glow-gold-strong transition-all duration-500 hover:scale-105"
            >
              Book Now
            </a>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="md:hidden relative h-10 w-10 rounded-full glass-panel flex items-center justify-center text-foreground hover:text-gold-400 transition-colors"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <Menu
                className={cn(
                  "absolute h-5 w-5 transition-all duration-300",
                  open ? "opacity-0 rotate-90" : "opacity-100 rotate-0",
                )}
              />
              <X
                className={cn(
                  "absolute h-5 w-5 transition-all duration-300",
                  open ? "opacity-100 rotate-0" : "opacity-0 -rotate-90",
                )}
              />
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-40 md:hidden transition-all duration-500",
          open ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!open}
      >
        <div
          className={cn(
            "absolute inset-0 bg-black-900/80 backdrop-blur-xl transition-opacity duration-500",
            open ? "opacity-100" : "opacity-0",
          )}
          onClick={() => setOpen(false)}
        />
        <div
          className={cn(
            "absolute right-0 top-0 h-full w-[85%] max-w-sm glass-panel-strong transition-transform duration-500 ease-out",
            open ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex flex-col h-full pt-28 px-8 pb-10">
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link, i) => (
                <li
                  key={link.href}
                  style={{
                    transitionDelay: open ? `${i * 60}ms` : "0ms",
                  }}
                  className={cn(
                    "transition-all duration-500",
                    open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0",
                  )}
                >
                  <a
                    href={link.href}
                    onClick={(e) => handleClick(e, link.href)}
                    className="block py-4 text-2xl font-serif text-foreground/90 hover:text-gradient-gold border-b border-border/40"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#booking"
              onClick={(e) => handleClick(e, "#booking")}
              className={cn(
                "mt-10 inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-medium bg-gradient-to-r from-gold-500 to-gold-400 text-primary-foreground glow-gold transition-all duration-500",
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
              )}
              style={{ transitionDelay: open ? "400ms" : "0ms" }}
            >
              Book Now
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
