"use client"

import { useRef, useState } from "react"
import { gsap, ScrollTrigger } from "@/lib/gsap"
import { useGSAP } from "@gsap/react"
import { AI_PROMPTS, AI_RESPONSES } from "@/lib/constants"

interface AICopilotProps {
  onSecretClick?: () => void
}

interface Message {
  type: "user" | "bot"
  content: string
}

export default function AICopilot({ onSecretClick }: AICopilotProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [messages, setMessages] = useState<Message[]>([
    {
      type: "bot",
      content:
        "Hola, soy el AI copilot de juampi.dev.<br>Puedo contarte sobre proyectos, stack, disponibilidad o formas de trabajar.<br><strong>Que queres saber?</strong>",
    },
  ])

  useGSAP(
    () => {
      gsap.from(".ai-wrapper", {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".ai-wrapper",
          start: "top 80%",
          toggleActions: "play none none none",
        },
      })
    },
    { scope: sectionRef }
  )

  const handlePromptClick = (prompt: { text: string; isSecret: boolean }) => {
    // Add user message
    setMessages((prev) => [...prev, { type: "user", content: prompt.text }])

    // Simulate response after delay
    setTimeout(() => {
      const response = AI_RESPONSES[prompt.text] || "Dame un segundo... → hola@juampi.dev"
      setMessages((prev) => [...prev, { type: "bot", content: response }])

      if (prompt.isSecret && onSecretClick) {
        setTimeout(onSecretClick, 800)
      }
    }, 700)
  }

  return (
    <section
      id="ai-section"
      ref={sectionRef}
      aria-labelledby="ai-heading"
      className="py-[clamp(4rem,8vh,7rem)] border-t border-[rgba(255,255,255,0.07)]"
    >
      <div className="container">
        <div className="ai-wrapper grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-[clamp(2rem,5vw,6rem)] items-center">
          {/* Copy */}
          <div className="ai-copy">
            <p className="section-eyebrow">AI Copilot</p>
            <h2
              className="ai-title font-editorial text-[clamp(1.8rem,3.5vw,2.8rem)] font-normal leading-[1.15] tracking-[-0.02em] mb-4"
              id="ai-heading"
            >
              Preguntame
              <br />
              lo que
              <br />
              <em className="italic text-accent">necesitas</em> saber.
            </h2>
            <p className="ai-desc text-[0.88rem] leading-[1.75] text-text-secondary">
              Un asistente entrenado sobre mi: mis proyectos, mi forma de trabajar, que tipo
              de colaboraciones busco. Podes explorar el portfolio o arrancar directamente
              una conversacion real.
            </p>
          </div>

          {/* Interface */}
          <div
            className="ai-interface bg-ink-2 border border-[rgba(255,255,255,0.07)] rounded-lg overflow-hidden"
            role="region"
            aria-label="AI Copilot interface"
          >
            <div className="ai-header flex items-center gap-3 p-4 border-b border-[rgba(255,255,255,0.07)] bg-[rgba(255,255,255,0.02)]">
              <span
                className="ai-dot w-2 h-2 rounded-full bg-accent shadow-[0_0_12px_#c8a96e] animate-pulse-dot"
                aria-hidden="true"
              />
              <span className="ai-label font-mono text-[0.65rem] tracking-[0.1em] uppercase text-text-secondary">
                juampi.ai
              </span>
              <span className="ai-beta ml-auto font-mono text-[0.55rem] tracking-[0.12em] uppercase text-accent border border-[rgba(200,169,110,0.15)] px-2 py-0.5 rounded-sm bg-[rgba(200,169,110,0.15)]">
                beta
              </span>
            </div>

            <div
              className="ai-messages p-5 flex flex-col gap-4 min-h-[160px] max-h-[300px] overflow-y-auto"
              aria-live="polite"
            >
              {messages.map((msg, index) => (
                <p
                  key={index}
                  className={`ai-msg font-mono text-[0.78rem] leading-[1.65] ${
                    msg.type === "user"
                      ? "self-end bg-surface border border-[rgba(255,255,255,0.07)] px-3.5 py-2.5 rounded-tl rounded-tr rounded-bl text-text-primary max-w-[80%]"
                      : "text-text-secondary [&_strong]:text-accent [&_strong]:font-medium"
                  }`}
                  dangerouslySetInnerHTML={{ __html: msg.content }}
                />
              ))}
            </div>

            <div className="ai-starter-prompts p-4 pt-3 border-t border-[rgba(255,255,255,0.07)] flex flex-col gap-2">
              <p className="ai-starter-label font-mono text-[0.55rem] tracking-[0.15em] uppercase text-text-muted mb-1">
                Sugerencias
              </p>
              {AI_PROMPTS.map((prompt, index) => (
                <button
                  key={index}
                  className="ai-prompt-chip flex items-center gap-2 font-mono text-[0.7rem] text-text-secondary py-2 px-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.07)] rounded-sm text-left hover:bg-[rgba(200,169,110,0.15)] hover:border-[rgba(200,169,110,0.3)] hover:text-text-primary transition-all before:content-['>'] before:text-accent"
                  data-cursor="hover"
                  onClick={() => handlePromptClick(prompt)}
                >
                  {prompt.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
