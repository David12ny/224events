"use client"

/**
 * Animated SVG visuals for each service.
 * Each one is a self-contained square illustration that animates subtly
 * while visible. Used by the scroll-triggered showcase.
 */

type VisualProps = { active: boolean }

const GoldDefs = () => (
  <defs>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#f7e089" />
      <stop offset="35%" stopColor="#e6b94a" />
      <stop offset="65%" stopColor="#c9962b" />
      <stop offset="100%" stopColor="#f4d47a" />
    </linearGradient>
    <linearGradient id="goldGradDark" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor="#b88a2a" />
      <stop offset="100%" stopColor="#6b4e14" />
    </linearGradient>
    <radialGradient id="glowGrad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="rgba(244, 212, 122, 0.5)" />
      <stop offset="100%" stopColor="rgba(244, 212, 122, 0)" />
    </radialGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="4" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
)

const BaseFrame = ({ children }: { children: React.ReactNode }) => (
  <svg
    viewBox="0 0 400 400"
    className="w-full h-full"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <GoldDefs />
    <circle cx="200" cy="200" r="180" fill="url(#glowGrad)" opacity="0.6" />
    <circle
      cx="200"
      cy="200"
      r="175"
      fill="none"
      stroke="url(#goldGrad)"
      strokeWidth="0.5"
      opacity="0.3"
    />
    {children}
  </svg>
)

/* -------------------- WAITERS -------------------- */
export function WaitersVisual({ active }: VisualProps) {
  return (
    <BaseFrame>
      {/* Arm holding tray */}
      <g transform="translate(200 200)">
        {/* Body silhouette (shoulder/arm) */}
        <path
          d="M -80 80 Q -60 20 -20 -30 Q 0 -50 20 -50 L 60 -50 Q 80 -45 80 -30 L 80 60 L -80 80 Z"
          fill="url(#goldGradDark)"
          opacity="0.35"
        />
        {/* Tray */}
        <ellipse cx="0" cy="-60" rx="120" ry="14" fill="url(#goldGrad)" />
        <ellipse cx="0" cy="-64" rx="120" ry="10" fill="#2a1d08" />
        <ellipse cx="0" cy="-66" rx="116" ry="7" fill="url(#goldGrad)" opacity="0.5" />
        {/* Glasses on tray */}
        {[-70, -35, 0, 35, 70].map((x, i) => (
          <g
            key={i}
            transform={`translate(${x} -70)`}
            className={active ? "animate-glass-shimmer" : ""}
            style={{ animationDelay: `${i * 0.3}s` }}
          >
            <path
              d="M -10 0 L -8 -30 L 8 -30 L 10 0 Z"
              fill="rgba(244, 212, 122, 0.25)"
              stroke="url(#goldGrad)"
              strokeWidth="1"
            />
            {/* Liquid */}
            <path
              d="M -7 -6 L -6 -20 L 6 -20 L 7 -6 Z"
              fill="url(#goldGrad)"
              opacity="0.7"
            />
            {/* Highlight */}
            <ellipse cx="-4" cy="-22" rx="1.5" ry="5" fill="#fff" opacity="0.7" />
          </g>
        ))}
        {/* Sparkles */}
        {active &&
          [-60, 0, 60].map((x, i) => (
            <circle
              key={i}
              cx={x}
              cy="-90"
              r="2"
              fill="#fff"
              className="animate-sparkle"
              style={{ animationDelay: `${i * 0.4}s` }}
            />
          ))}
      </g>
    </BaseFrame>
  )
}

/* -------------------- BARTENDERS -------------------- */
export function BartendersVisual({ active }: VisualProps) {
  return (
    <BaseFrame>
      <g transform="translate(200 210)">
        {/* Shaker */}
        <g transform="translate(-70 -40)">
          <path
            d="M -25 -60 L 25 -60 L 28 -50 L 22 -40 L 25 60 L -25 60 L -22 -40 L -28 -50 Z"
            fill="url(#goldGrad)"
          />
          <path
            d="M -22 -40 L 22 -40 L 25 60 L -25 60 Z"
            fill="url(#goldGradDark)"
            opacity="0.6"
          />
          <ellipse cx="0" cy="-58" rx="24" ry="4" fill="#f7e089" />
          {/* Shimmer */}
          <rect
            x="-18"
            y="-30"
            width="4"
            height="80"
            fill="#fff"
            opacity="0.4"
          />
        </g>

        {/* Pouring stream */}
        <path
          d="M -42 -95 Q -20 -70 0 -50 Q 20 -30 40 -20"
          fill="none"
          stroke="url(#goldGrad)"
          strokeWidth="4"
          strokeLinecap="round"
          className={active ? "animate-liquid" : ""}
          opacity="0.9"
        />

        {/* Cocktail glass */}
        <g transform="translate(50 20)">
          <path
            d="M -40 -40 L 40 -40 L 0 20 Z"
            fill="rgba(244, 212, 122, 0.2)"
            stroke="url(#goldGrad)"
            strokeWidth="2"
          />
          {/* Liquid with wave */}
          <path
            d="M -30 -30 L 30 -30 L 0 12 Z"
            fill="url(#goldGrad)"
            opacity="0.8"
            className={active ? "animate-liquid" : ""}
          />
          {/* Stem */}
          <rect x="-2" y="20" width="4" height="30" fill="url(#goldGrad)" />
          <ellipse cx="0" cy="52" rx="18" ry="3" fill="url(#goldGrad)" />
          {/* Cherry */}
          <circle cx="18" cy="-32" r="5" fill="#c72c2c" />
          <path
            d="M 18 -37 Q 25 -45 30 -50"
            fill="none"
            stroke="url(#goldGrad)"
            strokeWidth="1.5"
          />
          {/* Bubbles */}
          {active &&
            [
              { x: -10, y: -10, d: 0 },
              { x: 5, y: -20, d: 0.5 },
              { x: 15, y: -5, d: 1 },
            ].map((b, i) => (
              <circle
                key={i}
                cx={b.x}
                cy={b.y}
                r="1.5"
                fill="#fff"
                opacity="0.8"
                className="animate-sparkle"
                style={{ animationDelay: `${b.d}s` }}
              />
            ))}
        </g>
      </g>
    </BaseFrame>
  )
}

/* -------------------- RUNNERS -------------------- */
export function RunnersVisual({ active }: VisualProps) {
  return (
    <BaseFrame>
      <g transform="translate(200 220)">
        {/* Motion lines */}
        {active &&
          [-30, 0, 30, 60].map((y, i) => (
            <line
              key={i}
              x1="-180"
              y1={y - 40}
              x2="-60"
              y2={y - 40}
              stroke="url(#goldGrad)"
              strokeWidth="2"
              opacity="0.4"
              className="animate-liquid"
              style={{ animationDelay: `${i * 0.1}s` }}
            />
          ))}

        {/* Runner silhouette */}
        <g transform="translate(0 -20)">
          {/* Head */}
          <circle cx="0" cy="-100" r="18" fill="url(#goldGradDark)" />
          {/* Body */}
          <path
            d="M -15 -80 Q -20 -30 -25 20 L -10 30 L -5 -20 L 10 -20 L 15 30 L 30 20 Q 25 -30 15 -80 Z"
            fill="url(#goldGradDark)"
            opacity="0.9"
          />
          {/* Arms - one extended with plate */}
          <path
            d="M 15 -70 Q 50 -60 80 -40"
            fill="none"
            stroke="url(#goldGradDark)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M -15 -70 Q -40 -50 -55 -20"
            fill="none"
            stroke="url(#goldGradDark)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Legs in motion */}
          <path
            d="M -10 30 Q -25 60 -40 80"
            fill="none"
            stroke="url(#goldGradDark)"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M 10 30 Q 30 50 55 50"
            fill="none"
            stroke="url(#goldGradDark)"
            strokeWidth="14"
            strokeLinecap="round"
          />
        </g>

        {/* Plate in extended hand */}
        <g transform="translate(85 -60)">
          <ellipse cx="0" cy="0" rx="35" ry="8" fill="url(#goldGrad)" />
          <ellipse cx="0" cy="-3" rx="30" ry="5" fill="#1a1208" />
          <ellipse cx="0" cy="-5" rx="20" ry="3" fill="url(#goldGrad)" opacity="0.8" />
          {/* Steam */}
          {active &&
            [0, 1, 2].map((i) => (
              <circle
                key={i}
                cx={-8 + i * 8}
                cy="-12"
                r="3"
                fill="#fff"
                opacity="0.3"
                className="animate-steam"
                style={{
                  animationDelay: `${i * 0.6}s`,
                  ["--tx" as string]: `${(i - 1) * 8}px`,
                }}
              />
            ))}
        </g>
      </g>
    </BaseFrame>
  )
}

/* -------------------- PORTERS -------------------- */
export function PortersVisual({ active }: VisualProps) {
  return (
    <BaseFrame>
      <g transform="translate(200 200)">
        {/* Polished floor with wipe effect */}
        <ellipse cx="0" cy="80" rx="150" ry="20" fill="url(#goldGrad)" opacity="0.15" />

        {/* Luggage / cart */}
        <g transform="translate(-20 -10)">
          {/* Cart handle */}
          <path
            d="M -60 -80 L -60 -20 L 70 -20"
            fill="none"
            stroke="url(#goldGrad)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Suitcase stack */}
          <rect
            x="-40"
            y="-20"
            width="90"
            height="40"
            rx="4"
            fill="url(#goldGradDark)"
            stroke="url(#goldGrad)"
            strokeWidth="1.5"
          />
          <rect
            x="-30"
            y="-50"
            width="70"
            height="30"
            rx="3"
            fill="url(#goldGradDark)"
            stroke="url(#goldGrad)"
            strokeWidth="1.5"
          />
          <rect
            x="-25"
            y="-75"
            width="55"
            height="25"
            rx="3"
            fill="url(#goldGradDark)"
            stroke="url(#goldGrad)"
            strokeWidth="1.5"
          />
          {/* Wheels */}
          <circle cx="-30" cy="30" r="10" fill="#1a1208" stroke="url(#goldGrad)" strokeWidth="2" />
          <circle cx="40" cy="30" r="10" fill="#1a1208" stroke="url(#goldGrad)" strokeWidth="2" />
        </g>

        {/* Wipe motion */}
        {active && (
          <rect
            x="-200"
            y="-120"
            width="80"
            height="240"
            fill="url(#goldGrad)"
            opacity="0.15"
            className="animate-light-streak"
            style={{ transformOrigin: "center" }}
          />
        )}

        {/* Sparkles */}
        {active &&
          [
            { x: -80, y: -60, d: 0 },
            { x: 60, y: -90, d: 0.4 },
            { x: 90, y: -20, d: 0.8 },
            { x: -60, y: 50, d: 1.2 },
            { x: 70, y: 70, d: 1.6 },
          ].map((s, i) => (
            <g
              key={i}
              transform={`translate(${s.x} ${s.y})`}
              className="animate-sparkle"
              style={{ animationDelay: `${s.d}s` }}
            >
              <path
                d="M 0 -8 L 2 -2 L 8 0 L 2 2 L 0 8 L -2 2 L -8 0 L -2 -2 Z"
                fill="#f7e089"
                filter="url(#glow)"
              />
            </g>
          ))}
      </g>
    </BaseFrame>
  )
}

/* -------------------- HOSTESSES -------------------- */
export function HostessesVisual({ active }: VisualProps) {
  return (
    <BaseFrame>
      <g transform="translate(200 210)">
        {/* Spotlight */}
        <path
          d="M -140 -180 L 140 -180 L 80 100 L -80 100 Z"
          fill="url(#goldGrad)"
          opacity="0.08"
        />

        {/* Elegant figure */}
        <g>
          {/* Head */}
          <circle cx="0" cy="-130" r="22" fill="url(#goldGrad)" opacity="0.95" />
          {/* Hair */}
          <path
            d="M -22 -135 Q -25 -155 -15 -155 L 15 -155 Q 25 -155 22 -135 L 22 -120 Q 15 -108 0 -108 Q -15 -108 -22 -120 Z"
            fill="url(#goldGradDark)"
          />
          {/* Neck */}
          <rect x="-5" y="-110" width="10" height="12" fill="url(#goldGrad)" opacity="0.8" />
          {/* Dress body */}
          <path
            d="M -28 -98 Q -35 -60 -30 -20 L -60 90 L 60 90 L 30 -20 Q 35 -60 28 -98 Z"
            fill="url(#goldGradDark)"
          />
          {/* Dress highlight */}
          <path
            d="M -28 -98 Q -35 -60 -30 -20 L 0 -10 L 0 -100 Z"
            fill="url(#goldGrad)"
            opacity="0.3"
          />
          {/* Welcoming arm gesture */}
          <path
            d="M -28 -85 Q -70 -60 -100 -20 Q -105 -15 -100 -10"
            fill="none"
            stroke="url(#goldGrad)"
            strokeWidth="10"
            strokeLinecap="round"
            opacity="0.95"
          />
          {/* Opposite arm */}
          <path
            d="M 28 -85 Q 55 -40 50 0"
            fill="none"
            stroke="url(#goldGrad)"
            strokeWidth="10"
            strokeLinecap="round"
            opacity="0.95"
          />
          {/* Waist accent */}
          <rect x="-30" y="-20" width="60" height="5" fill="url(#goldGrad)" />
        </g>

        {/* Fade-in welcome sparkles near hand */}
        {active &&
          [0, 1, 2, 3].map((i) => (
            <circle
              key={i}
              cx={-110 + i * 4}
              cy={-15 + i * 3}
              r="2.5"
              fill="#f7e089"
              filter="url(#glow)"
              className="animate-sparkle"
              style={{ animationDelay: `${i * 0.25}s` }}
            />
          ))}
      </g>
    </BaseFrame>
  )
}

/* -------------------- MODELS -------------------- */
export function ModelsVisual({ active }: VisualProps) {
  return (
    <BaseFrame>
      <g transform="translate(200 210)">
        {/* Spotlight cones */}
        <path
          d="M -120 -200 L 120 -200 L 60 110 L -60 110 Z"
          fill="url(#goldGrad)"
          opacity="0.08"
          className={active ? "animate-spotlight" : ""}
          style={{ transformOrigin: "center top" }}
        />
        <path
          d="M -80 -200 L 80 -200 L 40 110 L -40 110 Z"
          fill="url(#goldGrad)"
          opacity="0.12"
        />

        {/* Runway */}
        <path
          d="M -120 110 L 120 110 L 180 140 L -180 140 Z"
          fill="url(#goldGradDark)"
        />
        <line
          x1="-100"
          y1="125"
          x2="100"
          y2="125"
          stroke="url(#goldGrad)"
          strokeWidth="1"
          opacity="0.5"
        />

        {/* Model pose */}
        <g>
          {/* Head */}
          <circle cx="0" cy="-140" r="20" fill="url(#goldGrad)" />
          {/* Long hair */}
          <path
            d="M -20 -140 Q -28 -100 -20 -60 L -15 -80 Z"
            fill="url(#goldGradDark)"
          />
          <path
            d="M 20 -140 Q 28 -100 20 -60 L 15 -80 Z"
            fill="url(#goldGradDark)"
          />
          {/* Torso - angled pose */}
          <path
            d="M -18 -118 Q -25 -80 -22 -40 Q -30 0 -15 40 L 10 40 Q 25 0 18 -40 Q 25 -80 18 -118 Z"
            fill="url(#goldGradDark)"
          />
          {/* One arm on hip */}
          <path
            d="M -22 -90 Q -50 -70 -45 -40 Q -40 -20 -25 -20"
            fill="none"
            stroke="url(#goldGradDark)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Other arm extended */}
          <path
            d="M 22 -90 Q 45 -80 55 -70"
            fill="none"
            stroke="url(#goldGradDark)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Long legs */}
          <path
            d="M -12 40 Q -20 70 -15 110"
            fill="none"
            stroke="url(#goldGradDark)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 8 40 Q 15 70 18 110"
            fill="none"
            stroke="url(#goldGradDark)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Dress shimmer */}
          <path
            d="M -20 -60 L 20 -60 L 15 0 L -15 0 Z"
            fill="url(#goldGrad)"
            opacity="0.5"
          />
        </g>
      </g>
    </BaseFrame>
  )
}

/* -------------------- CATERING -------------------- */
export function CateringVisual({ active }: VisualProps) {
  return (
    <BaseFrame>
      <g transform="translate(200 220)">
        {/* Steam particles */}
        {active &&
          [
            { x: -30, d: 0 },
            { x: -10, d: 0.5 },
            { x: 10, d: 1 },
            { x: 30, d: 1.5 },
          ].map((s, i) => (
            <g key={i}>
              <circle
                cx={s.x}
                cy="-90"
                r="4"
                fill="#fff"
                opacity="0.4"
                className="animate-steam"
                style={{
                  animationDelay: `${s.d}s`,
                  ["--tx" as string]: `${(i - 1.5) * 10}px`,
                }}
              />
              <circle
                cx={s.x + 5}
                cy="-85"
                r="3"
                fill="#fff"
                opacity="0.25"
                className="animate-steam"
                style={{
                  animationDelay: `${s.d + 0.3}s`,
                  ["--tx" as string]: `${(i - 1) * 8}px`,
                }}
              />
            </g>
          ))}

        {/* Cloche lid being lifted */}
        <g transform="translate(60 -30)" opacity="0.8">
          <path
            d="M -30 20 Q -30 -20 0 -20 Q 30 -20 30 20 Z"
            fill="url(#goldGrad)"
            opacity="0.6"
          />
          <circle cx="0" cy="-23" r="3" fill="url(#goldGrad)" />
        </g>

        {/* Plate */}
        <ellipse cx="0" cy="-30" rx="100" ry="20" fill="url(#goldGrad)" />
        <ellipse cx="0" cy="-35" rx="95" ry="16" fill="#1a1208" />
        <ellipse cx="0" cy="-38" rx="85" ry="12" fill="url(#goldGradDark)" opacity="0.6" />

        {/* Food */}
        <g transform="translate(0 -42)">
          {/* Main protein */}
          <ellipse cx="-20" cy="0" rx="25" ry="10" fill="#8b4513" />
          <ellipse cx="-20" cy="-2" rx="22" ry="7" fill="#a0522d" />
          {/* Garnish */}
          <circle cx="15" cy="-2" r="5" fill="#4a5d2a" />
          <circle cx="25" cy="0" r="4" fill="#6b8b3a" />
          <circle cx="20" cy="-6" r="3" fill="#7a9d3f" />
          {/* Sauce drizzle */}
          <path
            d="M -40 5 Q -20 2 0 5 Q 20 8 40 3"
            fill="none"
            stroke="#c9962b"
            strokeWidth="1.5"
            opacity="0.8"
          />
          {/* Gold leaf */}
          <circle cx="-15" cy="-8" r="2" fill="url(#goldGrad)" opacity="0.9" />
          <circle cx="0" cy="-5" r="1.5" fill="url(#goldGrad)" opacity="0.9" />
        </g>

        {/* Tray base */}
        <rect
          x="-150"
          y="-12"
          width="300"
          height="8"
          rx="2"
          fill="url(#goldGrad)"
        />
        <rect x="-150" y="-5" width="300" height="3" fill="url(#goldGradDark)" />

        {/* Cutlery */}
        <g transform="translate(-130 -30)">
          <rect x="-2" y="-20" width="4" height="40" fill="url(#goldGrad)" />
          <path
            d="M -5 -25 L -2 -20 L 2 -20 L 5 -25 L 3 -30 L -3 -30 Z"
            fill="url(#goldGrad)"
          />
        </g>
        <g transform="translate(130 -30)">
          <rect x="-2" y="-20" width="4" height="40" fill="url(#goldGrad)" />
          <ellipse cx="0" cy="-24" rx="6" ry="10" fill="url(#goldGrad)" />
        </g>
      </g>
    </BaseFrame>
  )
}

export const SERVICE_VISUALS = {
  waiters: WaitersVisual,
  bartenders: BartendersVisual,
  runners: RunnersVisual,
  porters: PortersVisual,
  hostesses: HostessesVisual,
  models: ModelsVisual,
  catering: CateringVisual,
}

export type ServiceKey = keyof typeof SERVICE_VISUALS
