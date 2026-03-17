"use client"

import { useEffect, useState } from "react"
import { NAV_ITEMS } from "@/lib/constants"

// Inline SVG logo (from JUAMPI.DEV Logo.svg)
function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 2292 1080"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g clipPath="url(#clip0_nav)">
        <mask
          id="mask0_nav"
          style={{ maskType: "luminance" }}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="2292"
          height="1080"
        >
          <path d="M2292 0H0V1080H2292V0Z" fill="white" />
        </mask>
        <g mask="url(#mask0_nav)">
          <path
            d="M167.768 559.286C167.768 570.536 165.77 580.312 161.777 588.616C157.782 596.652 152.457 603.348 145.801 608.705C139.144 613.795 131.556 617.545 123.035 619.955C114.781 622.366 106.261 623.571 97.4739 623.571C88.6876 623.571 80.0337 622.366 71.5132 619.955C63.259 617.545 55.8036 613.795 49.1471 608.705C42.4905 603.348 37.1652 596.652 33.1712 588.616C29.1773 580.312 27.1802 570.536 27.1802 559.286V334.286H78.3029V559.286C78.3029 568.929 80.2999 575.625 84.2939 579.375C88.288 583.125 92.6812 585 97.4739 585C102.267 585 106.66 583.125 110.654 579.375C114.648 575.625 116.645 568.929 116.645 559.286V0H167.768V559.286Z"
            fill="currentColor"
          />
          <path
            d="M373.792 0H424.915V559.286C424.915 570.536 422.917 580.312 418.924 588.616C414.93 596.652 409.604 603.348 402.948 608.705C396.291 613.795 388.703 617.545 380.182 619.955C371.929 622.366 363.408 623.571 354.621 623.571C345.835 623.571 337.18 622.366 328.66 619.955C320.406 617.545 312.951 613.795 306.294 608.705C299.638 603.348 294.312 596.652 290.318 588.616C286.324 580.312 284.327 570.536 284.327 559.286V0H335.45V559.286C335.45 568.929 337.447 575.625 341.441 579.375C345.435 583.125 349.828 585 354.621 585C359.414 585 363.807 583.125 367.801 579.375C371.795 575.625 373.792 568.929 373.792 559.286V0Z"
            fill="currentColor"
          />
          <path
            d="M682.062 617.143H630.939L622.951 483.75H587.405L579.816 617.143H528.694L579.816 0H630.939L682.062 617.143ZM620.156 441.964L605.378 128.571L590.201 441.964H620.156Z"
            fill="currentColor"
          />
          <path
            d="M919.637 0H964.77V617.143H920.038V244.286L885.291 591.429H865.319L830.573 244.286V617.143H785.841V0H830.973L875.305 372.857L919.637 0Z"
            fill="currentColor"
          />
          <path
            d="M1234.7 270C1234.7 286.071 1231.77 298.527 1225.91 307.366C1220.05 315.938 1212.33 322.233 1202.75 326.25C1193.16 330.267 1182.25 332.679 1169.99 333.482C1157.75 334.018 1145.23 334.286 1132.45 334.286V617.143H1081.33V0H1145.23C1167.86 0 1185.18 2.14286 1197.16 6.42857C1209.4 10.7143 1218.32 16.0714 1223.91 22.5C1229.51 28.9286 1232.7 35.8929 1233.5 43.3929C1234.3 50.8929 1234.7 57.8571 1234.7 64.2857V270ZM1183.58 64.2857C1183.58 57.8571 1182.65 52.9018 1180.78 49.2857C1179.18 45.4018 1176.25 42.3214 1171.99 40.0446C1167.73 37.5 1161.74 35.625 1154 34.4196C1146.54 33.2143 1136.82 32.6116 1124.83 32.6116H1132.45V301.607C1141.24 301.339 1149.36 300.67 1156.8 299.598C1164.25 298.259 1170.63 295.982 1175.96 292.768C1181.29 289.286 1185.42 284.464 1188.35 278.304C1191.54 271.875 1193.14 263.438 1193.14 253.125V64.2857H1183.58Z"
            fill="currentColor"
          />
          <path d="M1344.55 617.143V0H1395.67V617.143H1344.55Z" fill="currentColor" />
          <path
            d="M1489.69 617.143V581.25H1497.3V35.8929H1489.69V0H1591.66V35.8929H1584.04V581.25H1591.66V617.143H1489.69Z"
            fill="currentColor"
          />
          <path
            d="M1729.11 617.143V581.25H1736.73V35.8929H1729.11V0H1831.08V35.8929H1823.47V581.25H1831.08V617.143H1729.11Z"
            fill="currentColor"
          />
          <path
            d="M2126.58 617.143H2075.46L2067.47 483.75H2031.93L2024.34 617.143H1973.21L2024.34 0H2075.46L2126.58 617.143ZM2064.68 441.964L2049.9 128.571L2034.72 441.964H2064.68Z"
            fill="currentColor"
          />
          <path
            d="M2285.99 697.012L17.3072 1017.76L21.6961 1049.18L2290.38 728.428L2285.99 697.012Z"
            fill="currentColor"
          />
          <path
            d="M2283.22 1017.77L15.202 697.116L10.8188 728.49L2278.83 1049.15L2283.22 1017.77Z"
            fill="currentColor"
          />
          <path d="M2292 694.286H0V728.571H2292V694.286Z" fill="currentColor" />
        </g>
      </g>
      <defs>
        <clipPath id="clip0_nav">
          <rect width="2292" height="1080" fill="white" />
        </clipPath>
      </defs>
    </svg>
  )
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      id="nav"
      aria-label="Navegacion principal"
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isScrolled
          ? "py-4 bg-[rgba(12,12,14,0.92)] backdrop-blur-[20px] border-b border-[rgba(255,255,255,0.07)]"
          : "py-6"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="nav-logo flex items-center gap-3 opacity-0"
            aria-label="juampi.dev — inicio"
            data-cursor="hover"
          >
            <Logo className="w-20 h-auto text-text-primary md:w-[80px]" />
          </a>

          {/* Status - hidden on mobile */}
          <div
            className="nav-status hidden md:flex items-center gap-2 font-mono text-[0.65rem] text-text-muted tracking-[0.08em] uppercase"
            aria-label="Disponible para proyectos"
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#4ade80] shadow-[0_0_8px_#4ade80] animate-pulse-dot"
              aria-hidden="true"
            />
            available for work
          </div>

          {/* Links - hidden on mobile */}
          <ul className="nav-links hidden md:flex items-center gap-[clamp(1.5rem,3vw,2.5rem)] list-none opacity-0">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="font-mono text-[0.7rem] tracking-[0.1em] uppercase text-text-secondary hover:text-text-primary transition-colors relative after:content-[''] after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-px after:bg-accent after:transition-[width] after:duration-300 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:after:w-full"
                  data-cursor="hover"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA - hidden on mobile */}
          <a
            href="#contact"
            className="nav-cta hidden md:block font-mono text-[0.65rem] tracking-[0.1em] uppercase py-[0.55rem] px-[1.2rem] border border-[rgba(255,255,255,0.12)] rounded-sm text-text-secondary hover:text-accent hover:border-accent hover:bg-[rgba(200,169,110,0.15)] transition-all opacity-0"
            data-cursor="hover"
          >
            {"Let's talk"}
          </a>

          {/* Hamburger (mobile) */}
          <button
            className="hamburger flex md:hidden flex-col gap-[5px] p-2"
            aria-label="Menu"
            id="hamburger-btn"
          >
            <span className="block w-[22px] h-px bg-text-secondary transition-all" />
            <span className="block w-[22px] h-px bg-text-secondary transition-all" />
            <span className="block w-[22px] h-px bg-text-secondary transition-all" />
          </button>
        </div>
      </div>
    </nav>
  )
}
