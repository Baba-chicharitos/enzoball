import { useEffect, useRef, useState } from 'react'

export default function FootballArt() {
  const ref = useRef<SVGSVGElement>(null)
  const [kick, setKick] = useState(false)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setKick(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])
  return (
    <svg
      ref={ref}
      className={`football-art ${kick ? 'kick' : ''}`}
      viewBox="0 0 640 620"
      fill="none"
      role="img"
      aria-label="Illustration originale provisoire : silhouette de footballeur sur un terrain"
    >
      <defs>
        <linearGradient id="pitch-gradient" x1="0" y1="0" x2="640" y2="620">
          <stop stopColor="#294330" />
          <stop offset="1" stopColor="#101B16" />
        </linearGradient>
        <pattern id="pitch-grid" width="72" height="72" patternUnits="userSpaceOnUse">
          <path d="M72 0H0V72" stroke="#C5F248" strokeOpacity=".08" />
        </pattern>
        <linearGradient id="shirt" x1="260" y1="200" x2="430" y2="340">
          <stop stopColor="#D7FF73" />
          <stop offset="1" stopColor="#7EA735" />
        </linearGradient>
      </defs>
      <rect width="640" height="620" fill="url(#pitch-gradient)" />
      <rect width="640" height="620" fill="url(#pitch-grid)" />
      <g stroke="#92AC92" strokeOpacity=".22" strokeWidth="2">
        <path d="M-80 530 480 110 810 340M-20 565 540 145M120 650l570-420" />
        <ellipse cx="455" cy="375" rx="170" ry="80" transform="rotate(-34 455 375)" />
        <path d="m440 155 42 58 125-91" />
      </g>
      <text
        x="500"
        y="136"
        fontSize="100"
        fontFamily="Arial"
        fontWeight="900"
        fill="#C5F248"
        opacity=".07"
        transform="rotate(90 500 136)"
      >
        ENZOBALL
      </text>
      <ellipse cx="344" cy="526" rx="153" ry="21" fill="#070E0A" opacity=".45" />
      <g className="player">
        <path
          d="m284 313-51 85-38 106 34 12 54-94 54-64"
          fill="#26382D"
          stroke="#7C937B"
          strokeWidth="3"
        />
        <path d="m195 500-28 12-23 16c-9 10 17 16 35 12l52-24" fill="#DAEDCA" />
        <g className="kicking-leg">
          <path
            d="m327 326 31 75 74 47-16 27-102-50-43-78"
            fill="#364D36"
            stroke="#8CA385"
            strokeWidth="3"
          />
          <path d="m417 450 26 11 30 8c18 11 0 19-16 17l-44-10" fill="#D7F4BA" />
        </g>
        <path d="m280 168-41 33-57 21-39 49 20 15 49-39 51-12" fill="#9BAA8A" />
        <path d="m346 184 49 39 48-4 12 22-64 14-59-33" fill="#A7B294" />
        <path d="m282 166 51 1 35 39-30 126-66 22-41-36 25-101Z" fill="url(#shirt)" />
        <path d="m276 320 64-4 10 51-67 22-29-28Z" fill="#14251C" />
        <path d="m291 151-6 22 24 23 26-24-9-26" fill="#A9B89A" />
        <path d="M282 113q4-31 32-24 31 6 25 34l-7 30-20 14-25-18Z" fill="#B7C2A5" />
        <path d="M280 119q-8-38 29-40 35 1 34 31l-21-4-14 12-29 10" fill="#16241B" />
        <path d="m297 218 19 2-13 50" stroke="#243720" strokeWidth="5" />
        <path
          d="m247 243 18 11M335 201l-8 26"
          stroke="#F4FFE5"
          strokeOpacity=".5"
          strokeWidth="3"
        />
      </g>
      <g className="shot-ball">
        <circle cx="482" cy="488" r="23" fill="#F1F4E6" />
        <path d="m481 476 12 9-5 14h-14l-4-13Z" fill="#17271D" />
        <path
          d="m481 476-2-10m14 19 11-1m-16 15 5 9m-19-9-7 5m3-18-9-5"
          stroke="#17271D"
          strokeWidth="2"
        />
      </g>
      <g stroke="#C5F248" strokeWidth="2" opacity=".6">
        <path d="M72 91h38M91 72v38M548 532h28M562 518v28" />
        <circle cx="551" cy="82" r="4" />
      </g>
      <text x="32" y="589" fill="#ADC2AA" fontSize="11" fontFamily="monospace" letterSpacing="2">
        ILLUSTRATION PROVISOIRE · STUDIO ENZOBALL
      </text>
    </svg>
  )
}
