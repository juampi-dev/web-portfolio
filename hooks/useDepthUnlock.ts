"use client"

import { useState, useEffect, useCallback, useRef } from "react"

export function useDepthUnlock() {
  const [showToast, setShowToast] = useState(false)
  const toastTimerRef = useRef<NodeJS.Timeout | null>(null)
  const cheatBufferRef = useRef("")

  const triggerUnlock = useCallback(() => {
    setShowToast(true)
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current)
    }
    toastTimerRef.current = setTimeout(() => {
      setShowToast(false)
    }, 4500)
  }, [])

  const hideToast = useCallback(() => {
    setShowToast(false)
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current)
    }
  }, [])

  // Konami-style cheat code: type "depth"
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      cheatBufferRef.current += e.key.toLowerCase()
      if (cheatBufferRef.current.length > 6) {
        cheatBufferRef.current = cheatBufferRef.current.slice(-6)
      }
      if (cheatBufferRef.current.includes("depth")) {
        cheatBufferRef.current = ""
        triggerUnlock()
      }
    }

    document.addEventListener("keypress", handleKeyPress)
    return () => document.removeEventListener("keypress", handleKeyPress)
  }, [triggerUnlock])

  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current)
      }
    }
  }, [])

  return { showToast, triggerUnlock, hideToast }
}
