"use client"

interface DepthToastProps {
  show: boolean
}

export default function DepthToast({ show }: DepthToastProps) {
  return (
    <div
      id="depth-toast"
      role="alert"
      aria-live="assertive"
      className={`fixed bottom-8 left-1/2 bg-ink-2 border border-accent rounded-md p-4 px-6 z-[300] text-center max-w-[360px] w-[calc(100%-2rem)] transition-all duration-300
        ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5 pointer-events-none"}
      `}
      style={{
        transform: `translateX(-50%) translateY(${show ? 0 : 20}px)`,
      }}
    >
      <p className="toast-title font-editorial italic text-[1.1rem] text-accent mb-1">
        Surface unlocked.
      </p>
      <p className="toast-sub font-mono text-[0.65rem] text-text-muted tracking-[0.08em]">
        {"// escribi el codigo para ir mas adentro."}
      </p>
    </div>
  )
}
