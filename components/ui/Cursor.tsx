"use client"

import { useCursor } from "@/hooks/useCursor"

export default function Cursor() {
  const { cursorState, position, isTouch } = useCursor()

  if (isTouch) return null

  return (
    <div
      id="cursor"
      className={`fixed top-0 left-0 pointer-events-none z-[9999] rounded-full transition-[width,height,background] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] mix-blend-normal
        ${cursorState === "" ? "w-[10px] h-[10px] bg-accent" : ""}
        ${cursorState === "hover" ? "w-10 h-10 bg-transparent border border-accent" : ""}
        ${cursorState === "hover-text" ? "w-[60px] h-[60px] bg-[rgba(200,169,110,0.15)] border border-accent" : ""}
      `}
      style={{
        transform: `translate(${position.x - (cursorState === "" ? 5 : cursorState === "hover" ? 20 : 30)}px, ${position.y - (cursorState === "" ? 5 : cursorState === "hover" ? 20 : 30)}px)`,
      }}
      aria-hidden="true"
    />
  )
}
