"use client"

import { useRef } from "react"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { useGSAP } from "@gsap/react"
import { CAPABILITIES } from "@/lib/constants"

export default function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".capability-item")

      items.forEach((el, i) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none none",
          },
          delay: i * 0.1,
        })
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="py-[clamp(4rem,8vh,7rem)] border-t border-[rgba(255,255,255,0.07)] relative"
    >
      <div className="container">
        <div className="capability-row grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
          {CAPABILITIES.map((cap, index) => (
            <div
              key={cap.index}
              className={`capability-item p-[clamp(1.5rem,3vw,2.5rem)] relative overflow-hidden opacity-0 translate-y-5 group
                ${index < 3 ? "lg:border-r border-[rgba(255,255,255,0.07)]" : ""}
                ${index % 2 === 0 && index < 2 ? "sm:border-r sm:lg:border-r-0" : ""}
                ${index >= 2 ? "sm:border-t lg:border-t-0 border-[rgba(255,255,255,0.07)]" : ""}
                ${index >= 1 ? "border-t sm:border-t-0 border-[rgba(255,255,255,0.07)]" : ""}
              `}
            >
              {/* Top accent line on hover */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

              <span className="capability-index block font-mono text-[0.6rem] text-text-muted tracking-[0.1em] mb-5">
                {cap.index}
              </span>
              <h3 className="capability-title font-sans text-[clamp(0.95rem,1.5vw,1.05rem)] font-semibold text-text-primary tracking-[-0.01em] mb-2">
                {cap.title}
              </h3>
              <p className="capability-desc font-sans text-[0.82rem] leading-[1.6] text-text-muted font-normal">
                {cap.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
