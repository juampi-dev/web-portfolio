"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { createPortal } from "react-dom"
import { PALETTE_ITEMS } from "@/lib/constants"

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
  onUnlock: () => void
}

export default function CommandPalette({ isOpen, onClose, onUnlock }: CommandPaletteProps) {
  const [query, setQuery] = useState("")
  const [activeIndex, setActiveIndex] = useState(0)
  const [mounted, setMounted] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  // Filter items based on query
  const filteredItems = PALETTE_ITEMS.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  )

  // Mount check for portal
  useEffect(() => {
    setMounted(true)
  }, [])

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50)
      setQuery("")
      setActiveIndex(0)
    }
  }, [isOpen])

  // Reset active index when filter changes
  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  const handleAction = useCallback(
    (item: (typeof PALETTE_ITEMS)[0]) => {
      onClose()

      if (item.href) {
        setTimeout(() => {
          document.querySelector(item.href!)?.scrollIntoView({ behavior: "smooth" })
        }, 200)
      }

      if (item.action === "email") {
        window.location.href = "mailto:hola@juampi.dev"
      }

      if (item.action === "github") {
        window.open("https://github.com/", "_blank")
      }

      if (item.action === "unlock") {
        setTimeout(onUnlock, 200)
      }
    },
    [onClose, onUnlock]
  )

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault()
        setActiveIndex((prev) => Math.min(prev + 1, filteredItems.length - 1))
      }
      if (e.key === "ArrowUp") {
        e.preventDefault()
        setActiveIndex((prev) => Math.max(prev - 1, 0))
      }
      if (e.key === "Enter" && filteredItems[activeIndex]) {
        e.preventDefault()
        handleAction(filteredItems[activeIndex])
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, activeIndex, filteredItems, handleAction])

  if (!mounted) return null

  return createPortal(
    <div
      id="palette-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      aria-hidden={!isOpen}
      className={`fixed inset-0 bg-[rgba(0,0,0,0.7)] backdrop-blur-[8px] z-[200] flex items-start justify-center pt-[clamp(4rem,15vh,8rem)] transition-opacity duration-200
        ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
      `}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div
        className={`palette-box w-full max-w-[580px] mx-4 bg-ink-2 border border-[rgba(255,255,255,0.12)] rounded-lg overflow-hidden shadow-[0_40px_80px_rgba(0,0,0,0.5)] transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]
          ${isOpen ? "scale-100 translate-y-0" : "scale-[0.98] -translate-y-[10px]"}
        `}
      >
        {/* Input Row */}
        <div className="palette-input-row flex items-center gap-3 p-4 px-5 border-b border-[rgba(255,255,255,0.07)]">
          <svg
            className="palette-icon text-text-muted flex-shrink-0"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M11 11L14 14"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <input
            ref={inputRef}
            className="palette-input bg-transparent border-none outline-none font-mono text-[0.88rem] text-text-primary flex-1 placeholder:text-text-muted"
            type="text"
            placeholder="Buscar o escribir un comando..."
            autoComplete="off"
            aria-label="Buscar comandos"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <span
            className="palette-esc font-mono text-[0.6rem] text-text-muted border border-[rgba(255,255,255,0.12)] px-2 py-0.5 rounded-sm"
            aria-label="Presionar Escape para cerrar"
          >
            ESC
          </span>
        </div>

        {/* Results */}
        <div className="palette-results p-2 max-h-[320px] overflow-y-auto" role="listbox">
          {filteredItems.length > 0 ? (
            <>
              <p className="palette-section-label font-mono text-[0.55rem] tracking-[0.15em] uppercase text-text-muted px-3 py-2 pt-2">
                Resultados
              </p>
              {filteredItems.map((item, index) => (
                <div
                  key={item.label}
                  role="option"
                  aria-selected={index === activeIndex}
                  className={`palette-item flex items-center gap-3 px-3 py-2.5 rounded cursor-pointer transition-colors font-sans text-[0.82rem]
                    ${index === activeIndex ? "bg-surface text-text-primary" : "text-text-secondary hover:bg-surface hover:text-text-primary"}
                    ${item.accent ? "text-accent" : ""}
                  `}
                  onClick={() => handleAction(item)}
                >
                  <span className="palette-item-icon text-[0.8rem] w-5 text-center text-text-muted">
                    {"◎"}
                  </span>
                  <span className={item.accent ? "text-accent" : ""}>{item.label}</span>
                  {item.description && (
                    <span className="text-text-muted ml-1">— {item.description}</span>
                  )}
                </div>
              ))}
            </>
          ) : (
            <p className="text-center text-text-muted font-mono text-[0.75rem] py-8">
              Sin resultados
            </p>
          )}
        </div>
      </div>
    </div>,
    document.body
  )
}
