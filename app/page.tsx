"use client"

import { useCommandPalette } from "@/hooks/useCommandPalette"
import { useDepthUnlock } from "@/hooks/useDepthUnlock"

import Navbar from "@/components/nav/Navbar"
import Hero from "@/components/hero/Hero"
import Capabilities from "@/components/capabilities/Capabilities"
import ProjectList from "@/components/projects/ProjectList"
import About from "@/components/about/About"
import Reel from "@/components/reel/Reel"
import Writing from "@/components/writing/Writing"
import AICopilot from "@/components/ai/AICopilot"
import Contact from "@/components/contact/Contact"
import Footer from "@/components/Footer"
import Cursor from "@/components/ui/Cursor"
import CommandPalette from "@/components/ui/CommandPalette"
import DepthToast from "@/components/ui/DepthToast"

export default function Home() {
  const { isOpen, open, close } = useCommandPalette()
  const { showToast, triggerUnlock } = useDepthUnlock()

  return (
    <>
      {/* Noise overlay */}
      <div className="noise-overlay" aria-hidden="true" />

      {/* Custom cursor */}
      <Cursor />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main>
        <Hero onOpenPalette={open} />
        <Capabilities />
        <ProjectList />
        <About />
        <Reel />
        <Writing />
        <AICopilot onSecretClick={triggerUnlock} />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />

      {/* Command Palette */}
      <CommandPalette isOpen={isOpen} onClose={close} onUnlock={triggerUnlock} />

      {/* Depth Toast */}
      <DepthToast show={showToast} />
    </>
  )
}
