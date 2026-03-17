"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { useGSAP } from "@gsap/react"

export default function Hero({ onOpenPalette }: { onOpenPalette?: () => void }) {
  const heroRef = useRef<HTMLElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)

  useGSAP(
    () => {
      // Hero entrance timeline
      const tl = gsap.timeline({ delay: 0.1 })

      tl.to(".nav-logo", { opacity: 1, duration: 0.6, ease: "power2.out" })
        .to(".nav-links", { opacity: 1, duration: 0.5, ease: "power2.out" }, "-=0.3")
        .to(".nav-cta", { opacity: 1, duration: 0.5, ease: "power2.out" }, "-=0.3")
        .to(".hero-kicker", { opacity: 1, duration: 0.6, ease: "power2.out" }, "-=0.2")
        .to(
          ".hero-headline .line-inner",
          {
            y: 0,
            duration: 1,
            ease: "power4.out",
            stagger: 0.12,
          },
          "-=0.3"
        )
        .to(
          ".hero-sub",
          { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
          "-=0.6"
        )
        .to(
          ".hero-actions",
          { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
          "-=0.4"
        )
        .to(
          ".hero-ai-teaser",
          { opacity: 1, duration: 0.5, ease: "power2.out" },
          "-=0.3"
        )
        .to(".hero-scroll-hint", { opacity: 1, duration: 0.5 }, "-=0.2")

      // Hero image parallax
      gsap.to(".hero-img", {
        y: -80,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      })
    },
    { scope: heroRef }
  )

  return (
    <section
      id="hero"
      ref={heroRef}
      aria-labelledby="hero-headline"
      className="min-h-svh flex flex-col justify-end pb-[clamp(3rem,8vh,6rem)] pt-32 relative overflow-hidden"
    >
      {/* Background */}
      <div className="hero-bg absolute inset-0 z-0" aria-hidden="true">
        <Image
          src="/assets/IMG_7211.jpg"
          alt=""
          fill
          priority
          className="hero-img absolute right-[-5%] bottom-0 w-[clamp(300px,55vw,760px)] h-full object-cover object-[center_top] opacity-[0.22] grayscale-[40%] contrast-[1.1]"
          style={{
            maskImage:
              "linear-gradient(to left, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to left, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 50%, transparent 100%)",
          }}
        />
        <div
          className="hero-gradient absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 15% 80%, rgba(200,169,110,0.04) 0%, transparent 70%), radial-gradient(ellipse 40% 60% at 80% 20%, rgba(100,80,200,0.03) 0%, transparent 60%)",
          }}
        />
        <div
          className="hero-grid absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage:
              "radial-gradient(ellipse 70% 70% at 20% 90%, black 0%, transparent 70%)",
          }}
        />
      </div>

      <div className="container hero-content relative z-[1]">
        {/* Kicker */}
        <div
          className="hero-kicker inline-flex items-center gap-3 font-mono text-[clamp(0.6rem,1.5vw,0.7rem)] tracking-[0.15em] uppercase text-accent mb-7 opacity-0"
          aria-hidden="true"
        >
          <span className="block w-8 h-px bg-accent" />
          Full-stack developer &amp; digital builder
        </div>

        {/* Headline */}
        <h1
          className="hero-headline font-editorial text-[clamp(2.8rem,8vw,7.5rem)] font-normal leading-[1.0] tracking-[-0.02em] text-text-primary mb-7 max-w-[14ch] overflow-hidden"
          id="hero-headline"
        >
          <span className="line block overflow-hidden">
            <span className="line-inner block translate-y-[110%]">Construyo</span>
          </span>
          <span className="line block overflow-hidden">
            <span className="line-inner block translate-y-[110%]">
              lo que <em className="italic text-accent">importa</em>
            </span>
          </span>
          <span className="line block overflow-hidden">
            <span className="line-inner block translate-y-[110%]">en la web.</span>
          </span>
        </h1>

        {/* Subhead */}
        <p className="hero-sub font-sans text-[clamp(0.9rem,1.8vw,1.05rem)] font-normal leading-[1.65] text-text-secondary max-w-[44ch] mb-10 opacity-0 translate-y-5">
          Experiencias frontend, sistemas backend, automatizaciones y&nbsp;AI&nbsp;integrations.
          Con criterio tecnico, visual y narrativo.
        </p>

        {/* Actions */}
        <div className="hero-actions flex items-center flex-wrap gap-4 opacity-0 translate-y-5">
          <a href="#projects" className="btn-primary" data-cursor="hover">
            Ver proyectos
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
          <a href="#contact" className="btn-ghost" data-cursor="hover">
            Hablemos
          </a>
        </div>

        {/* AI Teaser */}
        <div className="hero-ai-teaser mt-12 pt-8 border-t border-[rgba(255,255,255,0.07)] opacity-0">
          <p className="ai-teaser-label font-mono text-[0.6rem] tracking-[0.15em] uppercase text-text-muted mb-3">
            AI Copilot
          </p>
          <button
            onClick={onOpenPalette}
            className="ai-input-mock flex items-center gap-3 bg-ink-2 border border-[rgba(255,255,255,0.07)] rounded px-4 py-3 max-w-[480px] hover:border-[rgba(255,255,255,0.12)] transition-colors cursor-text w-full text-left"
            id="ai-teaser-input"
            data-cursor="hover"
            aria-label="Abrir command palette"
          >
            <svg
              className="ai-icon w-[18px] h-[18px] text-accent flex-shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2L2 7L12 12L22 7L12 2Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2 17L12 22L22 17"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M2 12L12 17L22 12"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="ai-placeholder font-mono text-[0.75rem] text-text-muted flex-1">
              Preguntame lo que necesites...
              <span className="text-text-secondary border-r border-text-secondary animate-blink pr-px" />
            </span>
            <span className="ai-shortcut font-mono text-[0.6rem] text-text-muted border border-[rgba(255,255,255,0.12)] px-[0.4rem] py-[0.2rem] rounded-sm whitespace-nowrap">
              Cmd K
            </span>
          </button>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="hero-scroll-hint absolute bottom-8 right-[clamp(1.25rem,5vw,3rem)] flex flex-col items-center gap-2 opacity-0 z-[2]">
        <span className="scroll-line w-px h-10 bg-gradient-to-b from-transparent to-accent animate-scroll-drop" />
        <span className="scroll-label font-mono text-[0.55rem] tracking-[0.2em] uppercase text-text-muted [writing-mode:vertical-rl]">
          Scroll
        </span>
      </div>
    </section>
  )
}
