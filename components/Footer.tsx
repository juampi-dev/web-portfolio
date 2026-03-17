"use client"

export default function Footer() {
  return (
    <footer
      id="footer"
      className="py-8 border-t border-[rgba(255,255,255,0.07)]"
    >
      <div className="container">
        <div className="footer-inner flex items-center justify-between flex-wrap gap-4">
          <span className="footer-copy font-mono text-[0.6rem] text-text-muted tracking-[0.08em]">
            © 2026 juampi.dev — Built with intention.
          </span>
          <span className="footer-hint font-mono text-[0.6rem] text-text-muted tracking-[0.08em] flex items-center gap-[0.4rem]">
            Command palette:
            <kbd className="bg-surface border border-[rgba(255,255,255,0.12)] rounded-sm px-[0.35rem] py-[0.15rem] text-[0.55rem] text-text-secondary">
              Cmd
            </kbd>
            <kbd className="bg-surface border border-[rgba(255,255,255,0.12)] rounded-sm px-[0.35rem] py-[0.15rem] text-[0.55rem] text-text-secondary">
              K
            </kbd>
          </span>
          <span className="footer-depth-hint font-mono text-[0.6rem] text-text-muted tracking-[0.08em] opacity-50">
            {"// hay mas. buscalo. "}
            <span className="text-accent">{"↓"}</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
