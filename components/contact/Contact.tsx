"use client"

import { useRef } from "react"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { useGSAP } from "@gsap/react"
import { CONTACT_LINKS } from "@/lib/constants"

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.from(".contact-headline", {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".contact-headline",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="py-[clamp(5rem,12vh,10rem)] border-t border-[rgba(255,255,255,0.07)]"
    >
      <div className="container">
        <div className="contact-inner grid grid-cols-1 md:grid-cols-2 gap-[clamp(2rem,5vw,6rem)] items-end">
          {/* Left */}
          <div>
            <p className="section-eyebrow">Contact</p>
            <h2
              className="contact-headline font-editorial text-[clamp(2.5rem,6vw,5rem)] font-normal leading-[1.05] tracking-[-0.03em] text-text-primary mb-6"
              id="contact-heading"
            >
              Construyamos
              <br />
              algo <em className="italic text-accent">real.</em>
            </h2>
            <p className="contact-sub text-[0.9rem] leading-[1.7] text-text-secondary max-w-[40ch] mb-10">
              Si tenes un proyecto, una idea o simplemente queres hablar sobre automatizacion,
              AI o experiencias web, escribime.
            </p>
            <a
              href="mailto:hola@juampi.dev"
              className="contact-email font-editorial italic text-[clamp(1.1rem,2vw,1.5rem)] text-accent inline-block border-b border-[rgba(200,169,110,0.3)] pb-1 hover:border-accent transition-colors"
              data-cursor="hover"
            >
              hola@juampi.dev
            </a>
          </div>

          {/* Right - Links */}
          <nav
            className="contact-links flex flex-col gap-0 self-stretch justify-end"
            aria-label="Links de contacto y redes"
          >
            {CONTACT_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="contact-link-item flex items-center justify-between py-5 border-t border-[rgba(255,255,255,0.07)] text-text-secondary hover:text-text-primary transition-colors group last:border-b"
                data-cursor="hover"
              >
                <span className="contact-link-name font-sans text-[0.95rem] font-medium">
                  {link.name}
                </span>
                <span
                  className="contact-link-arrow text-text-muted group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-hover:text-accent transition-all"
                  aria-hidden="true"
                >
                  {"↗"}
                </span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>
  )
}
