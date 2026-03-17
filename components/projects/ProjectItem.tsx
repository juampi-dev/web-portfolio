"use client"

interface Project {
  number: string
  name: string
  tags: string[]
  problem: string
  description: string
  resultNumber: string
  resultLabel: string
  href: string
}

export default function ProjectItem({ project }: { project: Project }) {
  return (
    <article className="project-item grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-[rgba(255,255,255,0.07)] py-[clamp(2rem,4vh,3.5rem)] relative overflow-hidden opacity-0 translate-y-[30px] hover:bg-[rgba(255,255,255,0.015)] transition-[background] duration-400 group last:border-b">
      {/* Meta */}
      <div className="project-meta flex flex-col justify-between pr-[clamp(1rem,3vw,3rem)]">
        <span className="project-number font-mono text-[0.6rem] text-text-muted tracking-[0.1em] mb-4 inline-block transition-transform duration-200 group-hover:-translate-x-1">
          {project.number}
        </span>
        <h3 className="project-name font-editorial text-[clamp(1.5rem,3vw,2.4rem)] font-normal leading-[1.15] tracking-[-0.02em] text-text-primary mb-4">
          {project.name}
        </h3>
        <div className="project-tags flex flex-wrap gap-[0.4rem] mt-auto">
          {project.tags.map((tag) => (
            <span key={tag} className="tag">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Detail */}
      <div className="project-detail flex flex-col justify-between pl-0 md:pl-[clamp(1rem,3vw,3rem)] border-l-0 md:border-l border-[rgba(255,255,255,0.07)] mt-6 md:mt-0 pt-6 md:pt-0 border-t md:border-t-0">
        <p className="project-problem font-mono text-[0.6rem] tracking-[0.12em] uppercase text-accent mb-2">
          {project.problem}
        </p>
        <p className="project-desc text-[0.88rem] leading-[1.7] text-text-secondary mb-6">
          {project.description}
        </p>
        <div className="project-result flex items-baseline gap-2 mb-8">
          <span className="result-number font-editorial text-[clamp(2rem,4vw,3rem)] italic text-accent leading-[1]">
            {project.resultNumber}
          </span>
          <span className="result-label font-mono text-[0.65rem] text-text-muted tracking-[0.08em] uppercase">
            {project.resultLabel}
          </span>
        </div>
        <a
          href={project.href}
          className="project-cta inline-flex items-center gap-2 font-mono text-[0.65rem] tracking-[0.1em] uppercase text-text-secondary border-b border-[rgba(255,255,255,0.12)] pb-1 hover:text-accent hover:border-accent transition-colors self-start after:content-['→'] after:transition-transform hover:after:translate-x-1"
          data-cursor="hover"
        >
          Ver caso
        </a>
      </div>
    </article>
  )
}
