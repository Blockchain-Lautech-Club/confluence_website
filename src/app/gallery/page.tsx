'use client'

import React, { useEffect } from 'react'
import Lenis from '@studio-freight/lenis'
import Navbar from '../components/2026/Navbar'
import Gallery2026 from '../components/2026/Gallery2026'
import Footer2026 from '../components/2026/Footer'
import StickyWhatsAppButton from '../components/2026/StickyWhatsAppButton'

export default function GalleryPage() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <div className="bg-[#000000] bg-grid min-h-screen overflow-x-hidden flex flex-col relative text-white">
      {/* Navbar */}
      <Navbar />

      {/* Main Content Container with top padding for fixed navbar */}
      <main className="pt-28 sm:pt-36 flex-1">
        <Gallery2026 />
      </main>

      {/* Footer */}
      <Footer2026 />

      {/* Sticky Community WhatsApp Button */}
      <StickyWhatsAppButton />
    </div>
  )
}
