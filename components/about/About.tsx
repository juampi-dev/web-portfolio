"use client"

import { useRef } from "react"
import Image from "next/image"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { useGSAP } from "@gsap/react"
import { PRINCIPLES } from "@/lib/constants"

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      // About statement reveal
      ScrollTrigger.create({
        trigger: ".about-statement",
        start: "top 80%",
        onEnter: () => {
          gsap.from(".about-statement", {
            opacity: 0,
            y: 30,
            duration: 0.9,
            ease: "power4.out",
          })
        },
      })

      // Principles stagger
      ScrollTrigger.create({
        trigger: ".about-principles",
        start: "top 80%",
        onEnter: () => {
          gsap.to(".principle-item", {
            opacity: 1,
            x: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: "power3.out",
          })
        },
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="py-[clamp(5rem,10vh,9rem)] border-t border-[rgba(255,255,255,0.07)]"
    >
      <div className="container">
        <div className="about-grid grid grid-cols-1 md:grid-cols-2 gap-[clamp(2rem,5vw,6rem)] items-start">
          {/* Left Column */}
          <div className="about-left">
            <p className="section-eyebrow">About</p>
            <h2
              className="about-statement font-editorial text-[clamp(1.8rem,4vw,3rem)] font-normal leading-[1.2] tracking-[-0.02em] text-text-primary mb-8"
              id="about-heading"
            >
              No construyo paginas.
              <br />
              Construyo <em className="italic text-accent">sistemas</em>
              <br />
              que piensan.
            </h2>

            <div className="about-bio text-[0.92rem] leading-[1.8] text-text-secondary mb-8 space-y-4">
              <p>
                Soy Juampi, desarrollador full-stack con base en Argentina. Empece por el
                frontend y fui yendo para adentro: backend, integraciones, automatizaciones,
                AI.
              </p>
              <p>
                Me interesan los problemas donde la solucion tecnica y la decision de diseno
                son la misma cosa. Trabajo mejor en entornos donde se valora la autonomia, el
                criterio y la trazabilidad.
              </p>
            </div>

            <div className="about-cta-row flex gap-4 flex-wrap">
              <a href="#contact" className="btn-primary" data-cursor="hover">
                Trabajar juntos
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M2 7H12M7 2L12 7L7 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a href="#" className="btn-ghost" data-cursor="hover">
                Ver CV
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div className="about-right flex flex-col gap-10">
            {/* Photo */}
            <div className="about-img-wrap relative aspect-[4/5] overflow-hidden rounded-sm">
              <Image
                src="/assets/IMG_7204.jpg"
                alt="Juampi en su setup de trabajo"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="about-img object-cover grayscale-[15%] contrast-[1.05] ken-burns"
              />
              <div
                className="about-img-overlay absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, rgba(12,12,14,0.6) 0%, transparent 50%)",
                }}
                aria-hidden="true"
              />
            </div>

            {/* Philosophy */}
            <div className="about-philosophy p-7 border border-[rgba(255,255,255,0.07)] rounded bg-ink-2 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent to-transparent" />
              <p className="philosophy-label font-mono text-[0.6rem] tracking-[0.15em] uppercase text-accent mb-4">
                {"// filosofia"}
              </p>
              <p className="philosophy-text font-editorial text-[1.05rem] italic leading-[1.7] text-text-secondary">
                {"\"Exploro patrones. Conecto sistemas. Diseno el flujo. Busco rendimiento y accesibilidad. Entrego con trazabilidad y metricas.\""}
              </p>
            </div>

            {/* Principles */}
            <ul
              className="about-principles list-none flex flex-col gap-0"
              aria-label="Principios de trabajo"
            >
              {PRINCIPLES.map((principle, index) => (
                <li
                  key={index}
                  className="principle-item flex items-center gap-4 py-4 border-b border-[rgba(255,255,255,0.07)] text-[0.88rem] text-text-secondary opacity-0 -translate-x-[10px] first:border-t"
                >
                  <span
                    className="principle-bullet w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0"
                    aria-hidden="true"
                  />
                  {principle}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
