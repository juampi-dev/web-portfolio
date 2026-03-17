"use client"

import { useRef } from "react"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { useGSAP } from "@gsap/react"
import { PROJECTS } from "@/lib/constants"
import ProjectItem from "./ProjectItem"

export default function ProjectList() {
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>(".project-item")

      items.forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        })
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      id="projects"
      ref={sectionRef}
      aria-labelledby="proj-heading"
      className="py-[clamp(5rem,10vh,9rem)]"
    >
      <div className="container">
        {/* Section Header */}
        <div className="section-header flex flex-col sm:flex-row sm:items-end justify-between mb-[clamp(3rem,6vh,5rem)] gap-4">
          <div>
            <p className="section-eyebrow">Selected work</p>
            <h2 className="section-title" id="proj-heading">
              Proyectos
              <br />
              <em>destacados</em>
            </h2>
          </div>
          <a
            href="#"
            className="section-link font-mono text-[0.65rem] tracking-[0.1em] uppercase text-text-muted flex items-center gap-2 whitespace-nowrap hover:text-accent transition-colors pb-1 after:content-['→'] after:transition-transform hover:after:translate-x-[3px]"
            data-cursor="hover"
          >
            All projects
          </a>
        </div>

        {/* Projects List */}
        <div className="projects-list flex flex-col gap-0">
          {PROJECTS.map((project) => (
            <ProjectItem key={project.number} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
