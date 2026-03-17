"use client"

import { useState, useEffect, useCallback, useRef } from "react"

type CursorState = "" | "hover" | "hover-text"

export function useCursor() {
  const [cursorState, setCursorState] = useState<CursorState>("")
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [isTouch, setIsTouch] = useState(false)
  const animatedPosition = useRef({ x: -100, y: -100 })
  const targetPosition = useRef({ x: -100, y: -100 })
  const animationFrameRef = useRef<number | null>(null)

  useEffect(() => {
    // Detect touch device
    if ("ontouchstart" in window) {
      setIsTouch(true)
      return
    }

    const handleMouseMove = (e: MouseEvent) => {
      targetPosition.current = { x: e.clientX, y: e.clientY }
    }

    const animate = () => {
      animatedPosition.current.x += (targetPosition.current.x - animatedPosition.current.x) * 0.18
      animatedPosition.current.y += (targetPosition.current.y - animatedPosition.current.y) * 0.18
      setPosition({ x: animatedPosition.current.x, y: animatedPosition.current.y })
      animationFrameRef.current = requestAnimationFrame(animate)
    }

    document.addEventListener("mousemove", handleMouseMove)
    animationFrameRef.current = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  // Set up hover listeners
  useEffect(() => {
    if (isTouch) return

    const handleMouseEnter = (e: Event) => {
      const target = e.target as HTMLElement
      const cursorType = target.dataset.cursor
      if (cursorType === "hover") {
        setCursorState("hover")
      } else if (cursorType === "hover-text") {
        setCursorState("hover-text")
      }
    }

    const handleMouseLeave = () => {
      setCursorState("")
    }

    const elements = document.querySelectorAll("[data-cursor]")
    elements.forEach((el) => {
      el.addEventListener("mouseenter", handleMouseEnter)
      el.addEventListener("mouseleave", handleMouseLeave)
    })

    return () => {
      elements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter)
        el.removeEventListener("mouseleave", handleMouseLeave)
      })
    }
  }, [isTouch])

  return { cursorState, position, isTouch }
}
