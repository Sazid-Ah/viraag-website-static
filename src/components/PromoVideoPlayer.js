'use client';

import { useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Sparkles } from 'lucide-react';

export default function PromoVideoPlayer() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(true);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => null);
      setPlaying(true);
    } else {
      el.pause();
      setPlaying(false);
    }
  };

  const restart = () => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = 0;
    el.play().catch(() => null);
    setPlaying(true);
  };

  return (
    <div className="promo-shell">
      <div className="promo-frame">
        <video
          ref={videoRef}
          className="promo-video"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/videos/app-promo-poster.jpg"
        >
          <source src="/videos/app-promo.mp4" type="video/mp4" />
        </video>

        <div className="promo-pill">
          <Sparkles size={13} />
          <span>Viraag App Reel</span>
        </div>

        <div className="promo-controls">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? 'Pause video' : 'Play video'}
            title={playing ? 'Pause' : 'Play'}
          >
            {playing ? <Pause size={15} /> : <Play size={15} />}
          </button>
          <button
            type="button"
            onClick={restart}
            aria-label="Restart video"
            title="Restart"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
