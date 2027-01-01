'use client';

import { useEffect, useState } from 'react';
import { Heart, Pause, Play, RotateCcw, ShieldCheck, Sparkles, Video } from 'lucide-react';

const REEL_SLIDES = [
  {
    title: 'Smart Partner Discovery.',
    subtitle: 'Browse verified profiles near you with Quick-Vibe filters and exact distance.',
    badge: 'Live Discovery · Online Now',
  },
  {
    title: 'Match Percentage & Likes.',
    subtitle: 'See your compatibility score when you match and start chatting instantly.',
    badge: 'Verified Profiles · 18+',
  },
  {
    title: 'Private Chat, Voice & Video.',
    subtitle: 'Safe, encrypted voice notes and HD video calls before sharing your number.',
    badge: 'HD Video Call · Private',
  },
];

export default function PromoVideoPlayer() {
  const [playing, setPlaying] = useState(true);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % REEL_SLIDES.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [playing]);

  const togglePlay = () => setPlaying((p) => !p);
  const restart = () => {
    setSlideIndex(0);
    setPlaying(true);
  };

  const slide = REEL_SLIDES[slideIndex];

  return (
    <div className="promo-shell">
      <div
        className="promo-frame"
        style={{
          background: 'linear-gradient(135deg, #2b0710 0%, #7e1519 48%, #c52726 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '28px 36px',
          gap: '28px',
          overflow: 'hidden',
        }}
      >
        {/* Left: Editorial Copy & Slide Highlights */}
        <div style={{ flex: 1, minWidth: 0, zIndex: 2, color: '#fff', textAlign: 'left', paddingTop: 28 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              background: 'rgba(255,255,255,0.14)',
              border: '1px solid rgba(255,255,255,0.28)',
              borderRadius: 999,
              padding: '6px 14px',
              fontSize: 12,
              fontWeight: 700,
              marginBottom: 18,
            }}
          >
            {slideIndex === 2 ? <Video size={13} /> : slideIndex === 1 ? <Heart size={13} fill="currentColor" /> : <ShieldCheck size={13} />}
            <span>{slide.badge}</span>
          </div>

          <h3
            key={`title-${slideIndex}`}
            style={{
              fontSize: 'clamp(1.6rem, 3.2vw, 2.5rem)',
              fontWeight: 800,
              lineHeight: 1.12,
              margin: '0 0 12px',
              color: '#fff',
              letterSpacing: '-0.02em',
            }}
          >
            {slide.title}
          </h3>

          <p
            style={{
              fontSize: 'clamp(0.95rem, 1.3vw, 1.08rem)',
              color: 'rgba(255,255,255,0.88)',
              lineHeight: 1.55,
              maxWidth: 460,
              margin: 0,
            }}
          >
            {slide.subtitle}
          </p>
        </div>

        {/* Right: Real Viraag Mobile App Preview */}
        <div
          style={{
            width: 'min(265px, 38%)',
            aspectRatio: '9 / 18.5',
            borderRadius: 24,
            border: '5px solid rgba(255,255,255,0.92)',
            boxShadow: '0 24px 50px rgba(0,0,0,0.45)',
            overflow: 'hidden',
            background: '#fff',
            flexShrink: 0,
            transform: playing ? 'translateY(0px) rotate(-2deg)' : 'translateY(2px) rotate(0deg)',
            transition: 'transform 0.6s ease',
          }}
        >
          <img
            src="/images/app-matches-preview.jpg"
            alt="Viraag Mobile App Matches Screen"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'top center',
              display: 'block',
            }}
          />
        </div>

        <div className="promo-pill">
          <Sparkles size={13} />
          <span>Viraag App Reel</span>
        </div>

        <div className="promo-controls">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? 'Pause reel' : 'Play reel'}
            title={playing ? 'Pause' : 'Play'}
          >
            {playing ? <Pause size={15} /> : <Play size={15} />}
          </button>
          <button
            type="button"
            onClick={restart}
            aria-label="Restart reel"
            title="Restart"
          >
            <RotateCcw size={14} />
          </button>
        </div>

        {/* Bottom Progress Bar */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 4,
            background: 'rgba(255,255,255,0.2)',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${((slideIndex + 1) / REEL_SLIDES.length) * 100}%`,
              background: '#ff4d6d',
              transition: 'width 0.45s ease',
            }}
          />
        </div>
      </div>
    </div>
  );
}
