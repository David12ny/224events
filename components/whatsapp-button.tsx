"use client"

import { useState } from "react"
import { MessageCircle, X, Phone } from "lucide-react"
import { cn } from "@/lib/utils"

const NUMBERS = [
  { display: "+27 67 891 8480", raw: "27678918480" },
  { display: "+27 73 662 0057", raw: "27736620057" },
  { display: "+27 65 112 8472", raw: "27651128472" },
]

const MESSAGE = encodeURIComponent(
  "Hello, I would like to enquire about your event staffing services.",
)

export function WhatsAppButton() {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-5 right-5 md:bottom-8 md:right-8 z-40">
      {/* Number list popover */}
      <div
        className={cn(
          "absolute bottom-full right-0 mb-3 w-64 transition-all duration-300 origin-bottom-right",
          open
            ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
            : "opacity-0 scale-90 translate-y-2 pointer-events-none",
        )}
      >
        <div className="glass-panel-strong rounded-2xl p-4 shadow-2xl">
          <div className="flex items-center justify-between mb-3 pb-3 border-b border-border">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gold-400">
                WhatsApp
              </p>
              <p className="text-sm font-serif text-foreground">Choose a number</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="h-7 w-7 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <ul className="space-y-1">
            {NUMBERS.map((n) => (
              <li key={n.raw}>
                <a
                  href={`https://wa.me/${n.raw}?text=${MESSAGE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-foreground hover:bg-gold-400/10 hover:text-gold-200 transition-colors group"
                >
                  <span className="h-8 w-8 rounded-full bg-[#25D366]/15 border border-[#25D366]/30 flex items-center justify-center">
                    <Phone className="h-3.5 w-3.5 text-[#25D366]" />
                  </span>
                  <span className="font-medium">{n.display}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Floating button */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label="Chat on WhatsApp"
        aria-expanded={open}
        className={cn(
          "relative h-14 w-14 md:h-16 md:w-16 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110",
          open ? "bg-muted" : "bg-gradient-to-br from-[#25D366] to-[#128C7E] animate-pulse-glow",
        )}
      >
        {/* Pulse rings */}
        {!open && (
          <>
            <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-40 animate-ping" />
            <span
              className="absolute inset-0 rounded-full bg-[#25D366] opacity-20 animate-ping"
              style={{ animationDelay: "0.5s" }}
            />
          </>
        )}
        <MessageCircle
          className={cn(
            "absolute h-6 w-6 md:h-7 md:w-7 transition-all duration-300",
            open
              ? "opacity-0 rotate-90 scale-0 text-foreground"
              : "opacity-100 rotate-0 scale-100 text-white",
          )}
        />
        <X
          className={cn(
            "absolute h-6 w-6 md:h-7 md:w-7 transition-all duration-300 text-foreground",
            open ? "opacity-100 rotate-0 scale-100" : "opacity-0 -rotate-90 scale-0",
          )}
        />
      </button>
    </div>
  )
}
