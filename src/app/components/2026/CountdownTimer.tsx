'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import confetti from "canvas-confetti";
import { Images, Sparkles, Trophy, Users, Calendar, ArrowUpRight } from 'lucide-react';
import { EVENT_GALLERY_URL } from '@/app/constants/2026';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface TimeUnit {
  label: string;
  value: number;
}

const CountdownTimer: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const [eventStarted, setEventStarted] = useState<boolean>(true);

  const targetDate: string = '2026-11-14T09:00:00';

  const startedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const now = new Date().getTime();
    const target = new Date(targetDate).getTime();
    const difference = target - now;

    if (difference > 0) {
      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000)
      });
      setEventStarted(false);
    } else {
      setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      setEventStarted(true);
    }
  }, [targetDate]);

  // Confetti trigger helper
  const popConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#ccff00', '#286cfd', '#ffffff', '#fbbf24', '#10b981'],
    });
  };

  // Confetti observer when event concludes
  useEffect(() => {
    if (!eventStarted) return;

    const el = startedRef.current;
    if (!el) return;

    let fired = false;

    const observer = new IntersectionObserver(
      entries => {
        const entry = entries[0];
        if (entry.isIntersecting && !fired) {
          fired = true;

          confetti({
            particleCount: 150,
            spread: 90,
            origin: { y: 0.6 },
            colors: ['#ccff00', '#286cfd', '#ffffff', '#fbbf24', '#10b981'],
          });
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [eventStarted]);

  const timeUnits: TimeUnit[] = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds }
  ];

  return (
    <div className="relative z-30 flex items-center justify-center p-4 px-6 md:px-20">
      <div className="bg-black/80 rounded-3xl p-6 sm:p-10 shadow-2xl border border-white/10 max-w-4xl w-full neo-shadow-blue">
        
        {eventStarted ? (
          <div ref={startedRef} className="text-center space-y-6">
            <div className="bg-gradient-to-br from-white/5 via-white/[0.02] to-transparent backdrop-blur-sm rounded-3xl p-6 sm:p-8 shadow-xl border border-white/10 transition-all duration-300 space-y-6">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-[#ccff00]/15 border border-[#ccff00]/40 text-[#ccff00] text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-[0_0_20px_rgba(204,255,0,0.2)]">
                <Sparkles className="w-4 h-4 text-[#ccff00] animate-pulse" />
                <span>Mission Accomplished · Confluence 2.0</span>
              </div>

              {/* Title & Subtitle */}
              <div>
                <h3 className="text-2xl sm:text-4xl md:text-5xl font-black text-white uppercase tracking-tight leading-tight">
                  Confluence 2.0 Was <span className="text-[#ccff00]">Unforgettable</span>!
                </h3>
                <p className="text-slate-300 text-xs sm:text-base max-w-xl mx-auto mt-2 leading-relaxed">
                  3 transformative days of keynote speeches, dev hackathon sprints, networking sessions, and community vibes. Thank you for showing up and making history!
                </p>
              </div>

              {/* 4 Impact Stat Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-2">
                <div className="bg-black/50 border border-white/10 rounded-2xl p-4 text-center hover:border-[#ccff00]/50 transition-colors">
                  <div className="text-2xl sm:text-4xl font-black text-[#ccff00] font-mono tracking-tight">
                    1,000+
                  </div>
                  <div className="text-slate-400 text-[10px] sm:text-xs font-bold uppercase tracking-wider mt-1 flex items-center justify-center gap-1">
                    <Users className="w-3 h-3 text-[#ccff00]" /> Attendees
                  </div>
                </div>

                <div className="bg-black/50 border border-white/10 rounded-2xl p-4 text-center hover:border-[#286cfd]/50 transition-colors">
                  <div className="text-2xl sm:text-4xl font-black text-[#286cfd] font-mono tracking-tight">
                    3
                  </div>
                  <div className="text-slate-400 text-[10px] sm:text-xs font-bold uppercase tracking-wider mt-1 flex items-center justify-center gap-1">
                    <Calendar className="w-3 h-3 text-[#286cfd]" /> Epic Days
                  </div>
                </div>

                <div className="bg-black/50 border border-white/10 rounded-2xl p-4 text-center hover:border-yellow-400/50 transition-colors">
                  <div className="text-2xl sm:text-4xl font-black text-[#facc15] font-mono tracking-tight">
                    20+
                  </div>
                  <div className="text-slate-400 text-[10px] sm:text-xs font-bold uppercase tracking-wider mt-1 flex items-center justify-center gap-1">
                    <Trophy className="w-3 h-3 text-[#facc15]" /> Speakers
                  </div>
                </div>

                <div className="bg-black/50 border border-white/10 rounded-2xl p-4 text-center hover:border-emerald-400/50 transition-colors">
                  <div className="text-2xl sm:text-4xl font-black text-emerald-400 font-mono tracking-tight">
                    #1
                  </div>
                  <div className="text-slate-400 text-[10px] sm:text-xs font-bold uppercase tracking-wider mt-1 flex items-center justify-center gap-1">
                    <Sparkles className="w-3 h-3 text-emerald-400" /> Student Summit
                  </div>
                </div>
              </div>

              {/* Gallery CTA & Confetti Button */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  href={EVENT_GALLERY_URL}
                  className="inline-flex items-center gap-2 bg-[#ccff00] hover:bg-[#b5e000] text-black font-black px-6 py-3.5 rounded-full text-xs sm:text-sm uppercase tracking-wider transition-all neo-shadow-blue hover:scale-105 border border-black cursor-pointer shadow-[0_0_20px_rgba(204,255,0,0.3)]"
                >
                  <Images className="w-4 h-4" />
                  <span>View Event Photo Gallery</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={popConfetti}
                  className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/15 text-white font-bold px-5 py-3.5 rounded-full text-xs sm:text-sm uppercase tracking-wider transition-all border border-white/15 cursor-pointer"
                >
                  <span>🎉 Pop Confetti</span>
                </button>
              </div>

            </div>
          </div>
        ) : (
          <div>
            <p className="text-center text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">
              Event Countdown
            </p>
            <div className="grid grid-cols-4 gap-3 sm:gap-6">
              {timeUnits.map((unit: TimeUnit, index: number) => (
                <div key={index} className="text-center">
                  <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 sm:p-6 shadow-lg border border-white/10 hover:bg-white/10 hover:scale-[1.02] transition-all duration-300">
                    <div className="text-2xl sm:text-5xl font-black text-white mb-1.5 font-mono tracking-tight">
                      {unit.value.toString().padStart(2, '0')}
                    </div>
                    <div className="text-slate-400 text-[9px] sm:text-xs font-bold uppercase tracking-wider">
                      {unit.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default CountdownTimer;
