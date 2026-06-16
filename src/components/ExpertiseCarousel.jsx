import { useState, useRef, useEffect, useCallback } from 'react';

const expertiseItems = [
  {
    id: 1,
    title: 'Cyber\nSecurity',
    bg: 'linear-gradient(135deg, #1a237e 0%, #0d47a1 30%, #b45309 60%, #1a237e 100%)',
    bgImage: null,
  },
  {
    id: 2,
    title: 'Cloud\nInfrastructure',
    bg: 'linear-gradient(135deg, #0f2027 0%, #203a43 40%, #2c5364 100%)',
    bgImage: null,
  },
  {
    id: 3,
    title: 'Data\nAnalytics',
    bg: 'linear-gradient(135deg, #1b0036 0%, #4a0072 40%, #b8860b 100%)',
    bgImage: null,
  },
  {
    id: 4,
    title: 'AI &\nMachine Learning',
    bg: 'linear-gradient(135deg, #0a3d2e 0%, #1b5e20 40%, #7b3f00 100%)',
    bgImage: null,
  },
  {
    id: 5,
    title: 'DevOps\n& Automation',
    bg: 'linear-gradient(135deg, #1a0000 0%, #7f0000 40%, #4a148c 100%)',
    bgImage: null,
  },
  {
    id: 6,
    title: 'Digital\nTransformation',
    bg: 'linear-gradient(135deg, #002171 0%, #1565c0 40%, #b45309 100%)',
    bgImage: null,
  },
];

const CARD_WIDTH = 260;
const CARD_HEIGHT = 160;
const PERSPECTIVE = 800;
const ROTATION_RANGE = 40; // degrees

export default function ExpertiseCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const dragStartX = useRef(null);
  const containerRef = useRef(null);
  const total = expertiseItems.length;

  const goTo = useCallback((index) => {
    const clamped = ((index % total) + total) % total;
    setActiveIndex(clamped);
    setDragOffset(0);
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 400);
  }, [total]);

  const handlePointerDown = (e) => {
    dragStartX.current = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
    setIsDragging(true);
    setDragOffset(0);
  };

  const handlePointerMove = (e) => {
    if (!isDragging || dragStartX.current === null) return;
    const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
    const delta = clientX - dragStartX.current;
    setDragOffset(delta);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragOffset < -60) {
      goTo(activeIndex + 1);
    } else if (dragOffset > 60) {
      goTo(activeIndex - 1);
    } else {
      setDragOffset(0);
    }
    dragStartX.current = null;
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onTouchMove = (e) => e.preventDefault();
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    return () => el.removeEventListener('touchmove', onTouchMove);
  }, []);

  const getCardStyle = (index) => {
    const offset = index - activeIndex;
    // Normalize offset to always pick shortest path (circular)
    let normalizedOffset = offset;
    if (normalizedOffset > total / 2) normalizedOffset -= total;
    if (normalizedOffset < -total / 2) normalizedOffset += total;

    // Add drag contribution
    const dragInfluence = dragOffset / CARD_WIDTH;
    const effectiveOffset = normalizedOffset - dragInfluence;

    const absOffset = Math.abs(effectiveOffset);
    const rotateY = -effectiveOffset * ROTATION_RANGE;
    const translateX = effectiveOffset * (CARD_WIDTH * 0.55);
    const translateZ = -absOffset * 120;
    const scale = 1 - absOffset * 0.08;
    const opacity = absOffset > 2.5 ? 0 : 1 - absOffset * 0.25;
    const zIndex = Math.round(100 - absOffset * 10);

    return {
      position: 'absolute',
      width: CARD_WIDTH,
      height: CARD_HEIGHT,
      left: '50%',
      top: '50%',
      marginLeft: -CARD_WIDTH / 2,
      marginTop: -CARD_HEIGHT / 2,
      transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
      opacity,
      zIndex,
      transition: isDragging ? 'none' : 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.4s ease',
      cursor: normalizedOffset === 0 ? 'default' : 'pointer',
      willChange: 'transform, opacity',
    };
  };

  return (
    <div style={{ background: '#f0f0f0', padding: '32px 0 40px' }}>
      {/* Title */}
      <h2 style={{
        textAlign: 'center',
        fontSize: 22,
        fontWeight: 800,
        color: '#1A1D23',
        lineHeight: 1.3,
        marginBottom: 32,
        padding: '0 24px',
      }}>
        Areas We<br />Serve / Expertise
      </h2>

      {/* 3D Carousel */}
      <div
        ref={containerRef}
        style={{
          position: 'relative',
          height: CARD_HEIGHT + 40,
          perspective: PERSPECTIVE,
          perspectiveOrigin: '50% 50%',
          touchAction: 'none',
          userSelect: 'none',
        }}
        onMouseDown={handlePointerDown}
        onMouseMove={handlePointerMove}
        onMouseUp={handlePointerUp}
        onMouseLeave={handlePointerUp}
        onTouchStart={handlePointerDown}
        onTouchMove={handlePointerMove}
        onTouchEnd={handlePointerUp}
      >
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transformStyle: 'preserve-3d',
        }}>
          {expertiseItems.map((item, index) => {
            const cardStyle = getCardStyle(index);
            const offset = index - activeIndex;
            let normalizedOffset = offset;
            if (normalizedOffset > total / 2) normalizedOffset -= total;
            if (normalizedOffset < -total / 2) normalizedOffset += total;
            const isCenter = Math.abs(normalizedOffset - dragOffset / CARD_WIDTH) < 0.5;

            return (
              <div
                key={item.id}
                style={cardStyle}
                onClick={() => {
                  if (!isDragging && Math.abs(dragOffset) < 10) {
                    goTo(index);
                  }
                }}
              >
                <div style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: 16,
                  background: item.bg,
                  position: 'relative',
                  overflow: 'hidden',
                  boxShadow: isCenter
                    ? '0 20px 60px rgba(0,0,0,0.4), 0 8px 24px rgba(0,0,0,0.3)'
                    : '0 8px 24px rgba(0,0,0,0.2)',
                }}>
                  {/* Marble swirl overlay */}
                  <MarbleOverlay />

                  {/* Text */}
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 20,
                  }}>
                    <span style={{
                      color: 'rgba(255,255,255,0.88)',
                      fontSize: 22,
                      fontWeight: 700,
                      textAlign: 'center',
                      lineHeight: 1.25,
                      textShadow: '0 2px 12px rgba(0,0,0,0.5)',
                      whiteSpace: 'pre-line',
                      letterSpacing: '-0.3px',
                    }}>
                      {item.title}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Dot indicators */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 8 }}>
        {expertiseItems.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            style={{
              width: i === activeIndex ? 18 : 6,
              height: 6,
              borderRadius: 3,
              background: i === activeIndex ? '#1A1D23' : '#C0C0C0',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              transition: 'width 0.3s ease, background 0.3s ease',
            }}
          />
        ))}
      </div>
    </div>
  );
}

// SVG marble swirl overlay for the card texture
function MarbleOverlay() {
  return (
    <svg
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.35 }}
      viewBox="0 0 260 160"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <filter id="turbulence">
          <feTurbulence type="fractalNoise" baseFrequency="0.018 0.025" numOctaves="4" seed="5" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="60" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <path d="M-20 80 Q 50 20, 130 80 T 280 80" stroke="rgba(255,220,120,0.6)" strokeWidth="28" fill="none" filter="url(#turbulence)" />
      <path d="M-20 40 Q 80 100, 160 40 T 280 60" stroke="rgba(180,130,60,0.4)" strokeWidth="18" fill="none" filter="url(#turbulence)" />
      <path d="M0 120 Q 100 60, 200 120 T 280 100" stroke="rgba(255,200,80,0.3)" strokeWidth="14" fill="none" filter="url(#turbulence)" />
    </svg>
  );
}
