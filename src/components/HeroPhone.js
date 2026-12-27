'use client';

import { useEffect, useState } from 'react';
import {
  Check,
  Heart,
  Pause,
  Play,
  ShieldCheck,
  Star,
  Video,
  X,
} from 'lucide-react';

const SCENES = [
  {
    id: 'meera',
    step: '01 · Smart Discovery',
    name: 'Meera',
    age: 24,
    city: 'Mumbai',
    tags: 'Coffee · Indie Music',
    image: '/images/match-meera.jpg',
    distance: '2 km away',
    toast: "It's a Match!",
    tilt: '-3deg',
    chipTop: { icon: 'shield', title: 'Photo Verified', sub: 'Trusted profile badge' },
    chipBottom: { icon: 'video', title: 'HD Video Call', sub: 'Encrypted & private' },
    bubbleLeft: null,
    bubbleRight: null,
    isCallScene: false,
  },
  {
    id: 'kabir',
    step: '02 · Chat & Stories',
    name: 'Kabir',
    age: 27,
    city: 'Delhi',
    tags: 'Rooftops · Photography',
    image: '/images/match-kabir.jpg',
    distance: '4 km away',
    toast: 'Super Liked!',
    tilt: '2.5deg',
    chipTop: null,
    chipBottom: null,
    bubbleLeft: 'Loved your coffee photo ☕',
    bubbleRight: 'Video call tonight? 🎥',
    isCallScene: false,
  },
  {
    id: 'couple',
    step: '03 · HD Video Calls',
    name: 'Ananya & Rohan',
    age: null,
    city: 'Bengaluru',
    tags: 'From first hello to first coffee',
    image: '/images/couple-story.jpg',
    distance: 'Live Call · 04:12',
    toast: 'Private & Encrypted',
    tilt: '-1.5deg',
    chipTop: null,
    chipBottom: { icon: 'video', title: 'Zero Number Sharing', sub: 'Call safely inside Viraag' },
    bubbleLeft: null,
    bubbleRight: null,
    isCallScene: true,
  },
];

const BURST_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];
const SCENE_DURATION_MS = 3800;

export default function HeroPhone() {
  const [index, setIndex] = useState(0);
  const [swipeDir, setSwipeDir] = useState(null);
  const [matchPop, setMatchPop] = useState(true);
  const [burstKey, setBurstKey] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const scene = SCENES[index];
  const nextScene = SCENES[(index + 1) % SCENES.length];

  // Auto-advance reel cleanly (exact Image 1 animated rhythm!)
  useEffect(() => {
    if (!autoPlay) return undefined;

    setMatchPop(false);
    const popTimer = setTimeout(() => {
      setMatchPop(true);
      setBurstKey((k) => k + 1);
    }, 650);

    const nextTimer = setTimeout(() => {
      setSwipeDir('like');
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % SCENES.length);
        setSwipeDir(null);
      }, 360);
    }, SCENE_DURATION_MS);

    return () => {
      clearTimeout(popTimer);
      clearTimeout(nextTimer);
    };
  }, [index, autoPlay]);

  const triggerAction = (action) => {
    if (swipeDir) return;
    setSwipeDir(action);

    if (action === 'like' || action === 'super') {
      setMatchPop(true);
      setBurstKey((k) => k + 1);
    }

    setTimeout(() => {
      setIndex((prev) => (prev + 1) % SCENES.length);
      setSwipeDir(null);
    }, 340);
  };

  return (
    <div className="hero-visual">
      {/* Glowing pulsing aura behind tilted phone */}
      <div className="hero-aura hero-aura-pulse" aria-hidden="true" />

      {/* Animated scene pill above phone */}
      <div key={`step-${scene.id}`} className="hero-scene-pill">
        <span className="hero-scene-dot" />
        {scene.step}
      </div>

      {/* Floating top-left trust chip (Scene 1) */}
      {scene.chipTop ? (
        <div key="chip-top" className="float-chip top float-anim-a">
          <div className="chip-icon">
            <ShieldCheck size={16} />
          </div>
          <div>
            <div className="chip-title">{scene.chipTop.title}</div>
            <div className="chip-sub">{scene.chipTop.sub}</div>
          </div>
        </div>
      ) : null}

      {/* Floating chat bubbles (Scene 2 — mirrors Image 1!) */}
      {scene.bubbleLeft ? (
        <div key={`bl-${scene.id}`} className="hero-chat-bubble left">
          {scene.bubbleLeft}
        </div>
      ) : null}
      {scene.bubbleRight ? (
        <div key={`br-${scene.id}`} className="hero-chat-bubble right dark">
          {scene.bubbleRight}
        </div>
      ) : null}

      {/* Tilted back card for depth */}
      <div className="phone-back-card hero-back-float" aria-hidden="true">
        <img src={nextScene.image} alt="" />
      </div>

      {/* Heart burst particles on match pop */}
      {matchPop ? (
        <div key={`burst-${burstKey}`} className="hero-heart-burst" aria-hidden="true">
          {BURST_ANGLES.map((deg) => (
            <span
              key={deg}
              className="burst-heart"
              style={{ '--ang': `${deg}deg` }}
            >
              ♥
            </span>
          ))}
        </div>
      ) : null}

      {/* Main tilted animated phone frame */}
      <div
        className="phone-frame hero-phone-reel"
        style={{ '--phone-tilt': scene.tilt }}
        aria-label="Animated Viraag App Preview"
      >
        <div className="phone-notch" aria-hidden="true" />
        <div className="phone-screen">
          <div className="phone-top">
            <img src="/logo.png" alt="Viraag" />
            <span className="phone-pill">
              <span className="live-dot" /> Live
            </span>
          </div>

          <div className="deck-stage">
            <div className="match-card next-layer">
              <img src={nextScene.image} alt="" className="match-photo" />
            </div>

            <div
              key={scene.id}
              className={`match-card active-layer ${
                swipeDir === 'pass'
                  ? 'swipe-left'
                  : swipeDir === 'like' || swipeDir === 'super'
                    ? 'swipe-right'
                    : ''
              }`}
            >
              <img
                src={scene.image}
                alt={`${scene.name} on Viraag`}
                className="match-photo hero-kenburns"
              />
              <div className="match-scrim" />

              {scene.isCallScene ? (
                <div className="hero-wave-pill">
                  <span className="wave-bars" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>HD Video Call · Private</span>
                </div>
              ) : null}

              {matchPop && !scene.isCallScene ? (
                <div className="match-toast hero-toast-pop">
                  <Heart size={13} fill="currentColor" />
                  <span>{scene.toast}</span>
                </div>
              ) : null}

              <div className="match-info">
                <div className="match-badges-row">
                  <span className="match-badge">
                    <Check size={11} /> Verified
                  </span>
                  <span className="match-badge subtle">{scene.distance}</span>
                </div>
                <h3>
                  {scene.age ? `${scene.name}, ${scene.age}` : scene.name}
                </h3>
                <p>
                  {scene.city} · {scene.tags}
                </p>
              </div>
            </div>
          </div>

          {/* Animated bottom timeline bar inside phone */}
          <div className="hero-reel-progress" aria-hidden="true">
            <span
              key={`prog-${index}-${autoPlay}`}
              className={`hero-reel-fill ${autoPlay ? 'running' : ''}`}
              style={{ animationDuration: `${SCENE_DURATION_MS}ms` }}
            />
          </div>

          <div className="phone-actions">
            <button
              type="button"
              className="p-action pass"
              onClick={() => triggerAction('pass')}
              aria-label="Pass"
              title="Pass"
            >
              <X size={20} />
            </button>
            <button
              type="button"
              className="p-action main hero-heart-pulse"
              onClick={() => triggerAction('like')}
              aria-label="Like"
              title="Like"
            >
              <Heart size={24} fill="currentColor" />
            </button>
            <button
              type="button"
              className="p-action super"
              onClick={() => triggerAction('super')}
              aria-label="Super Like"
              title="Super Like"
            >
              <Star size={19} fill="currentColor" />
            </button>
          </div>
        </div>
      </div>

      {/* Floating bottom-right badge */}
      {scene.chipBottom ? (
        <div key={`chip-bot-${scene.id}`} className="float-chip bottom float-anim-b">
          <div className="chip-icon">
            <Video size={16} />
          </div>
          <div>
            <div className="chip-title">{scene.chipBottom.title}</div>
            <div className="chip-sub">{scene.chipBottom.sub}</div>
          </div>
        </div>
      ) : null}

      {/* Sleek scene selector dots + Play/Pause control */}
      <div className="hero-reel-controls">
        {SCENES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              setSwipeDir(null);
              setIndex(i);
            }}
            className={`reel-dot ${i === index ? 'active' : ''}`}
            aria-label={`Show ${s.step}`}
          />
        ))}
        <button
          type="button"
          className="reel-toggle"
          onClick={() => setAutoPlay((p) => !p)}
          aria-label={autoPlay ? 'Pause reel' : 'Play reel'}
          title={autoPlay ? 'Pause animation' : 'Play animation'}
        >
          {autoPlay ? <Pause size={12} /> : <Play size={12} />}
        </button>
      </div>
    </div>
  );
}
