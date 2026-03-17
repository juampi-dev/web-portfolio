"use client"

import { useRef } from "react"
import Image from "next/image"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { useGSAP } from "@gsap/react"
import { MARQUEE_ITEMS } from "@/lib/constants"

export default function Reel() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      // Reel statement parallax
      gsap.to(".reel-statement", {
        y: -40,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="reel"
      ref={sectionRef}
      aria-hidden="true"
      className="py-[clamp(5rem,12vh,10rem)] overflow-hidden relative bg-ink-2 border-t border-b border-[rgba(255,255,255,0.07)]"
    >
      {/* Background image */}
      <Image
        src="/assets/IMG_7211.jpg"
        alt=""
        fill
        className="reel-bg-img object-cover opacity-[0.06] grayscale"
        aria-hidden="true"
      />

      <div className="container reel-content relative z-[1] text-center flex flex-col items-center gap-12">
        <span className="reel-overline font-mono text-[0.6rem] tracking-[0.2em] uppercase text-text-muted">
          Surface / Depth
        </span>
        <p className="reel-statement font-editorial text-[clamp(2.2rem,6vw,5.5rem)] font-normal leading-[1.1] tracking-[-0.02em] text-text-primary max-w-[18ch]">
          Primero se <em className="italic text-accent">entiende.</em>
          <br />
          Despues sorprende.
          <br />
          Despues se descubre.
        </p>
      </div>

      {/* Marquee */}
      <div className="reel-marquee w-full overflow-hidden py-6 border-t border-b border-[rgba(255,255,255,0.07)] mt-12">
        <div className="reel-marquee-inner flex gap-12 whitespace-nowrap animate-marquee">
          {/* First set */}
          {MARQUEE_ITEMS.map((item, index) => (
            <span key={`first-${index}`} className="flex items-center gap-12">
              <span className="reel-marquee-item font-editorial text-[clamp(1rem,2vw,1.4rem)] italic text-text-muted flex-shrink-0">
                {item}
              </span>
              <span className="reel-marquee-sep text-accent flex-shrink-0">—</span>
            </span>
          ))}
          {/* Duplicate for seamless loop */}
          {MARQUEE_ITEMS.map((item, index) => (
            <span key={`second-${index}`} className="flex items-center gap-12">
              <span className="reel-marquee-item font-editorial text-[clamp(1rem,2vw,1.4rem)] italic text-text-muted flex-shrink-0">
                {item}
              </span>
              <span className="reel-marquee-sep text-accent flex-shrink-0">—</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
