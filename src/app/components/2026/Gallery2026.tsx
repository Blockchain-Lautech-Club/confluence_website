'use client'

import React, { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import confetti from 'canvas-confetti'
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  Images, 
  Sparkles, 
  PartyPopper,
  ArrowLeft,
  Calendar,
  MapPin,
  ExternalLink,
  Code,
  Users,
  Award,
  Layers,
  Heart,
  Camera,
  Coffee,
  Trophy,
  Loader2
} from 'lucide-react'

export interface GalleryItem {
  image: string
  text: string
  track: string
  date?: string
  tag?: string
  publicId?: string
}

const TRACK_FILTERS = [
  { id: 'all', label: 'All (1,000+ Moments)' },
  { id: 'community', label: 'Community Track' },
  { id: 'dev', label: 'Dev Track' },
  { id: 'human', label: 'Human Layer' },
  { id: 'founders', label: 'Founders Track' },
  { id: 'picnic', label: 'Females Guild Picnic' },
  { id: 'creator', label: 'Creator Session' },
  { id: 'sports', label: 'Novelty Sport' },
  { id: 'sip', label: 'Sip and Paint' },
  { id: 'merchant', label: 'Merchant Session' },
  { id: 'team', label: 'Team Moments' },
];

export default function Gallery2026() {
  const [items, setItems] = useState<GalleryItem[]>([])
  const [selectedTrack, setSelectedTrack] = useState<string>('all')
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [visibleCount, setVisibleCount] = useState<number>(24)

  // Celebratory confetti burst
  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#ccff00', '#286cfd', '#ffffff', '#fbbf24', '#10b981'],
    });
  }

  // Load photos from /api/gallery (pointing to gallery/confluence2.0)
  useEffect(() => {
    async function loadApiPhotos() {
      try {
        setLoading(true)
        const res = await fetch('/api/gallery?edition=2026&track=all')
        if (res.ok) {
          const data = await res.json()
          if (data.items && data.items.length > 0) {
            setItems(data.items)
            return
          }
        }
        setItems([])
      } catch {
        setItems([])
      } finally {
        setLoading(false)
      }
    }

    loadApiPhotos()
  }, [])

  // Filter items
  const filteredItems = items.filter((item) => {
    if (selectedTrack === 'all') return true
    if (selectedTrack === 'team') {
      return item.track === 'dinner' || item.track === 'sync'
    }
    return item.track === selectedTrack
  })

  // Visible items for performance
  const displayedItems = filteredItems.slice(0, visibleCount)

  const handleNext = useCallback(() => {
    if (selectedIndex !== null && filteredItems.length > 0) {
      setSelectedIndex((selectedIndex + 1) % filteredItems.length)
    }
  }, [selectedIndex, filteredItems.length])

  const handlePrev = useCallback(() => {
    if (selectedIndex !== null && filteredItems.length > 0) {
      setSelectedIndex((selectedIndex - 1 + filteredItems.length) % filteredItems.length)
    }
  }, [selectedIndex, filteredItems.length])

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return
      if (e.key === 'Escape') setSelectedIndex(null)
      if (e.key === 'ArrowRight') handleNext()
      if (e.key === 'ArrowLeft') handlePrev()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedIndex, handleNext, handlePrev])

  return (
    <section className="py-10 px-4 sm:px-6 md:px-20 relative z-10 max-w-7xl mx-auto w-full">
      
      {/* Top Navigation & Back Link */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-300 hover:text-[#ccff00] transition-colors bg-white/5 border border-white/10 hover:border-[#ccff00]/40 px-4 py-2.5 rounded-full shadow"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Confluence 2.0 Home
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/2025#gallery"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 px-3.5 py-2 rounded-full transition-all"
          >
            <span>Relive 2025 Gallery</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={triggerConfetti}
            className="inline-flex items-center gap-1.5 text-xs font-black bg-[#ccff00]/15 hover:bg-[#ccff00]/25 text-[#ccff00] border border-[#ccff00]/40 px-3.5 py-2 rounded-full transition-all cursor-pointer shadow-[0_0_15px_rgba(204,255,0,0.15)]"
          >
            <PartyPopper className="w-3.5 h-3.5" />
            <span>Celebrate 🎉</span>
          </button>
        </div>
      </div>

      {/* Hero Header Badge & Title */}
      <div className="text-center space-y-4 mb-10">
        <div className="inline-flex items-center gap-2 bg-[#ccff00]/10 border border-[#ccff00]/30 text-[#ccff00] text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-[0_0_20px_rgba(204,255,0,0.15)]">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>Confluence 2.0 Official Event Gallery</span>
        </div>

        <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-white uppercase tracking-tight leading-tight">
          Confluence 2.0 <span className="text-[#ccff00]">Chronicles</span>
        </h1>

        <p className="text-slate-300 text-xs sm:text-base max-w-2xl mx-auto leading-relaxed">
          Relive 1,000+ moments across 11 tracks and sessions from November 12–14, 2026 at The Assembly, Ogbomoso. Thank you for attending and making history!
        </p>

        {/* Event Quick Details */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-slate-400 pt-1">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#ccff00]" /> November 12–14, 2026
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#286cfd]" /> The Assembly, Ogbomoso
          </span>
          <span>•</span>
          <span className="text-[#ccff00] font-black uppercase">
            {loading ? 'Loading Photos...' : `${filteredItems.length} Photos Captured`}
          </span>
        </div>
      </div>

      {/* Category / Folder Filters */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-10 max-w-5xl mx-auto">
        {TRACK_FILTERS.map((filter) => {
          const isActive = selectedTrack === filter.id
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => {
                setSelectedTrack(filter.id)
                setVisibleCount(24)
              }}
              className={`py-2 px-4 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border ${
                isActive
                  ? 'bg-[#ccff00] text-black border-[#ccff00] shadow-[0_0_20px_rgba(204,255,0,0.3)] font-black scale-105'
                  : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10 hover:border-white/20'
              }`}
            >
              {filter.label}
            </button>
          )
        })}
      </div>

      {/* Loading State / Photo Grid */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 space-y-4">
          <Loader2 className="w-10 h-10 text-[#ccff00] animate-spin" />
          <p className="text-slate-300 text-sm font-bold uppercase tracking-widest">
            Loading Gallery...
          </p>
        </div>
      ) : displayedItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 space-y-3 text-center">
          <Images className="w-10 h-10 text-slate-500" />
          <p className="text-slate-400 text-sm font-semibold">
            No photos found in this category yet.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedItems.map((item, index) => (
            <div
              key={item.publicId || item.image || index}
              onClick={() => setSelectedIndex(index)}
              className="group relative bg-black/60 rounded-3xl overflow-hidden border border-white/10 hover:border-[#ccff00]/60 transition-all duration-300 shadow-xl cursor-pointer hover:-translate-y-1 neo-shadow-blue"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-black/80">
                <Image
                  src={item.image}
                  alt={`Confluence 2.0 Photo ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />

                {/* Hover Overlay with Zoom Icon */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                  <div className="w-10 h-10 rounded-full bg-[#ccff00] text-black flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform">
                    <Maximize2 className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Load More Button */}
      {!loading && visibleCount < filteredItems.length && (
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + 24)}
            className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold py-3.5 px-8 rounded-full text-xs uppercase tracking-wider transition-all border border-white/15 hover:border-[#ccff00]/50 cursor-pointer"
          >
            <span>Load More Photos ({filteredItems.length - visibleCount} remaining)</span>
          </button>
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedIndex !== null && filteredItems[selectedIndex] && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setSelectedIndex(null)}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-slate-400 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-colors z-50 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              handlePrev()
            }}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/25 p-3 rounded-full transition-colors z-50 cursor-pointer hidden sm:flex items-center justify-center"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              handleNext()
            }}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 text-white bg-white/10 hover:bg-white/25 p-3 rounded-full transition-colors z-50 cursor-pointer hidden sm:flex items-center justify-center"
            aria-label="Next photo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Modal Content Box */}
          <div 
            className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* The Image */}
            <div className="relative w-full h-[60vh] sm:h-[70vh] rounded-3xl overflow-hidden border border-white/20 shadow-2xl bg-black">
              <Image
                src={filteredItems[selectedIndex].image}
                alt={filteredItems[selectedIndex].text || 'Confluence Photo'}
                fill
                priority
                className="object-contain"
              />
            </div>

            {/* Navigation controls below image */}
            <div className="w-full mt-4 flex items-center justify-center gap-3">
              <span className="text-xs text-slate-400 font-mono font-bold">
                {selectedIndex + 1} / {filteredItems.length}
              </span>

              <div className="flex sm:hidden items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="p-2 rounded-xl bg-white/10 text-white"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="p-2 rounded-xl bg-white/10 text-white"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Thank you note footer banner */}
      <div className="mt-16 bg-gradient-to-r from-blue-950/60 via-black to-lime-950/60 border border-white/10 rounded-3xl p-6 sm:p-10 text-center space-y-4 neo-shadow-blue">
        <h3 className="text-xl sm:text-3xl font-black text-white uppercase tracking-tight">
          Thank You To Every Attendee &amp; Builder!
        </h3>
        <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
          Confluence 2.0 was made possible by the passion of the LAUTECH Web3 community and supporters across Africa. See you at Confluence 3.0!
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#ccff00] hover:bg-[#b5e000] text-black font-black px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-all neo-shadow-blue"
          >
            <span>Return to Main Website</span>
          </Link>
        </div>
      </div>

    </section>
  )
}
