"use client"

import { useRef } from "react"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { useGSAP } from "@gsap/react"
import { WRITING_POSTS } from "@/lib/constants"

export default function Writing() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>(".writing-card")

      cards.forEach((card, i) => {
        gsap.to(card, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          delay: i * 0.1,
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        })
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="writing"
      ref={sectionRef}
      aria-labelledby="writing-heading"
      className="py-[clamp(5rem,10vh,9rem)]"
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header flex flex-col sm:flex-row sm:items-end justify-between mb-[clamp(3rem,6vh,5rem)] gap-4">
          <div>
            <p className="section-eyebrow">Thinking out loud</p>
            <h2 className="section-title" id="writing-heading">
              Writing &amp;
              <br />
              <em>notas</em>
            </h2>
          </div>
          <a
            href="#"
            className="section-link font-mono text-[0.65rem] tracking-[0.1em] uppercase text-text-muted flex items-center gap-2 whitespace-nowrap hover:text-accent transition-colors pb-1 after:content-['→'] after:transition-transform hover:after:translate-x-[3px]"
            data-cursor="hover"
          >
            All writing
          </a>
        </div>

        {/* Writing Grid */}
        <div className="writing-grid grid grid-cols-1 md:grid-cols-3 gap-[clamp(1rem,2vw,2rem)]">
          {WRITING_POSTS.map((post, index) => (
            <article
              key={index}
              className="writing-card border border-[rgba(255,255,255,0.07)] rounded p-[clamp(1.5rem,3vw,2rem)] bg-ink-2 hover:border-[rgba(255,255,255,0.12)] hover:bg-surface transition-all duration-300 relative overflow-hidden opacity-0 translate-y-5 group"
            >
              <p className="writing-date font-mono text-[0.6rem] text-text-muted tracking-[0.08em] mb-4">
                {post.date}
              </p>
              <p className="writing-topic font-mono text-[0.6rem] tracking-[0.1em] uppercase text-accent mb-2">
                {post.topic}
              </p>
              <h3 className="writing-title font-editorial text-[clamp(1.1rem,2vw,1.35rem)] leading-[1.3] tracking-[-0.01em] text-text-primary mb-3">
                {post.title}
              </h3>
              <p className="writing-excerpt text-[0.82rem] leading-[1.65] text-text-muted mb-6">
                {post.excerpt}
              </p>
              <a
                href={post.href}
                className="writing-read inline-flex items-center gap-[0.4rem] font-mono text-[0.62rem] tracking-[0.1em] uppercase text-text-secondary group-hover:text-accent transition-colors after:content-['→'] after:transition-transform group-hover:after:translate-x-[3px]"
                data-cursor="hover"
              >
                Leer nota
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
