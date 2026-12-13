import React, { useEffect, useRef, useState } from 'react';
import { Home, Trophy, User } from 'lucide-react';
import { ScreenType } from '../types/game';
import { triggerHaptic } from '../utils/haptics';
import { soundEngine } from '../utils/sound';

const LONG_PRESS_DELAY_MS = 250;
const MOVE_CANCEL_THRESHOLD = 14;

interface PointerStart {
  pointerId: number;
  x: number;
  y: number;
}

interface Props {
  active: ScreenType;
  lang: 'ar' | 'en';
  onNavigate: (screen: ScreenType) => void;
}

export const BottomNav: React.FC<Props> = ({ active, lang, onNavigate }) => {
  const [isScrubbing, setIsScrubbing] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const activeRef = useRef(active);
  const pointerStartRef = useRef<PointerStart | null>(null);
  const longPressTimerRef = useRef<number | null>(null);
  const scrubbingRef = useRef(false);
  const suppressClickRef = useRef(false);

  const items: { id: ScreenType; labelAr: string; labelEn: string; icon: React.ReactNode }[] = [
    { id: 'menu', labelAr: 'الرئيسية', labelEn: 'Home', icon: <Home className="w-5 h-5" /> },
    { id: 'history', labelAr: 'التصنيف', labelEn: 'Rank', icon: <Trophy className="w-5 h-5" /> },
    { id: 'profile', labelAr: 'حسابي', labelEn: 'Profile', icon: <User className="w-5 h-5" /> },
  ];

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => () => {
    if (longPressTimerRef.current !== null) {
      window.clearTimeout(longPressTimerRef.current);
    }
  }, []);

  const clearLongPressTimer = () => {
    if (longPressTimerRef.current !== null) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  };

  const navigate = (screen: ScreenType) => {
    if (activeRef.current === screen) return;
    activeRef.current = screen;
    soundEngine.playTap();
    triggerHaptic('light');
    onNavigate(screen);
  };

  const handlePointerDown = (
    event: React.PointerEvent<HTMLButtonElement>,
    screen: ScreenType
  ) => {
    if (event.button !== 0 || activeRef.current !== screen) return;

    pointerStartRef.current = {
      pointerId: event.pointerId,
      x: event.clientX,
      y: event.clientY,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    clearLongPressTimer();
    longPressTimerRef.current = window.setTimeout(() => {
      if (pointerStartRef.current?.pointerId !== event.pointerId) return;
      scrubbingRef.current = true;
      setIsScrubbing(true);
      triggerHaptic('medium');
    }, LONG_PRESS_DELAY_MS);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    const pointerStart = pointerStartRef.current;
    if (!pointerStart || pointerStart.pointerId !== event.pointerId) return;

    if (!scrubbingRef.current) {
      if (
        Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y) >
        MOVE_CANCEL_THRESHOLD
      ) {
        clearLongPressTimer();
        pointerStartRef.current = null;
      }
      return;
    }

    event.preventDefault();
    const target = document
      .elementFromPoint(event.clientX, event.clientY)
      ?.closest<HTMLButtonElement>('[data-tab-id]');
    if (!target || !navRef.current?.contains(target)) return;

    const item = items.find(({ id }) => id === target.dataset.tabId);
    if (item) navigate(item.id);
  };

  const finishPointer = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (pointerStartRef.current?.pointerId !== event.pointerId) return;
    clearLongPressTimer();
    pointerStartRef.current = null;

    if (!scrubbingRef.current) return;
    scrubbingRef.current = false;
    setIsScrubbing(false);
    suppressClickRef.current = true;
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 0);
  };

  return (
    <div className="pointer-events-none fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] inset-x-0 z-30 px-4">
      <nav
        ref={navRef}
        aria-label={lang === 'ar' ? 'التنقل بين الأقسام' : 'Section navigation'}
        className={`app-bottom-nav pointer-events-auto relative isolate mx-auto max-w-[360px] touch-none select-none rounded-3xl border border-white/25 bg-[#11151d]/95 p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.38),inset_0_1px_1px_rgba(255,255,255,0.2)] ${
          isScrubbing ? 'app-bottom-nav-scrubbing' : ''
        }`}
      >
        {isScrubbing && (
          <div
            className="app-bottom-nav-hint absolute -top-11 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1.5 text-[10px] font-bold shadow-lg"
            role="status"
          >
            {lang === 'ar' ? 'اسحب للتنقل بين الأقسام' : 'Drag to switch sections'}
          </div>
        )}
        <div className="grid grid-cols-3 gap-1">
          {items.map((item) => {
            const isActive = active === item.id;
            const label = lang === 'ar' ? item.labelAr : item.labelEn;
            return (
              <button
                key={item.id}
                type="button"
                data-tab-id={item.id}
                aria-current={isActive ? 'page' : undefined}
                aria-label={
                  isActive
                    ? `${label}. ${lang === 'ar' ? 'اضغط مطولًا واسحب للتنقل' : 'Long press and drag to switch'}`
                    : label
                }
                onClick={(event) => {
                  if (suppressClickRef.current) {
                    event.preventDefault();
                    return;
                  }
                  navigate(item.id);
                }}
                onPointerDown={(event) => handlePointerDown(event, item.id)}
                onPointerMove={handlePointerMove}
                onPointerUp={finishPointer}
                onPointerCancel={finishPointer}
                onContextMenu={(event) => event.preventDefault()}
                className={`relative flex flex-col items-center justify-center py-2 rounded-2xl transition-colors active:scale-95 ${
                  isActive ? 'text-cyan-300' : 'text-slate-200/80 hover:text-white'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`app-bottom-nav-active absolute inset-0 rounded-2xl border transition-colors duration-150 ${
                    isActive
                      ? 'border-cyan-300/40 bg-gradient-to-b from-cyan-400/25 to-purple-500/20'
                      : 'border-transparent bg-transparent'
                  }`}
                />
                <span
                  className={`relative z-10 transition-transform duration-150 ${
                    isActive ? '-translate-y-0.5 scale-105' : ''
                  }`}
                >
                  {item.icon}
                </span>
                <span className="relative z-10 text-[10px] font-bold mt-0.5">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
