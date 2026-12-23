import { useEffect } from 'react';

const MAX_TILT_DEG = 3.5;
const TILT_LERP = 0.15;

/**
 * - All devices: smooth damped 3D tile tilt (cached un-tilted rect, zero feedback jitter).
 * - Desktop fine pointer only: instant 1:1 natural 100px Liquid Glass reflection glow.
 * - Disabled when prefers-reduced-motion is enabled.
 */
export function useTileSpotlight(): void {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const isFinePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;

    let activeCard: HTMLElement | null = null;
    let cachedRect: { left: number; top: number; width: number; height: number } | null = null;
    let startScrollX = 0;
    let startScrollY = 0;

    let rafId: number | null = null;
    let releaseTimer: number | null = null;
    let isTouching = false;

    let curTiltX = 0;
    let curTiltY = 0;
    let targetTiltX = 0;
    let targetTiltY = 0;

    const clearStyles = (card: HTMLElement | null) => {
      if (!card) return;
      card.removeAttribute('data-spotlight');
      card.removeAttribute('data-tilt');
      card.style.removeProperty('--tilt-x');
      card.style.removeProperty('--tilt-y');
    };

    const tick = () => {
      rafId = null;
      const card = activeCard;
      if (!card) return;

      curTiltX += (targetTiltX - curTiltX) * TILT_LERP;
      curTiltY += (targetTiltY - curTiltY) * TILT_LERP;

      card.style.setProperty('--tilt-x', `${curTiltX.toFixed(3)}deg`);
      card.style.setProperty('--tilt-y', `${curTiltY.toFixed(3)}deg`);

      const settled =
        Math.abs(targetTiltX - curTiltX) < 0.02 && Math.abs(targetTiltY - curTiltY) < 0.02;

      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else if (
        targetTiltX === 0 &&
        targetTiltY === 0 &&
        !card.hasAttribute('data-spotlight')
      ) {
        clearStyles(card);
        activeCard = null;
        cachedRect = null;
      }
    };

    const scheduleTick = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const enterCard = (
      card: HTMLElement,
      clientX: number,
      clientY: number,
      enableGlow: boolean,
    ) => {
      if (releaseTimer !== null) {
        window.clearTimeout(releaseTimer);
        releaseTimer = null;
      }

      if (card !== activeCard) {
        clearStyles(activeCard);
        activeCard = card;

        const r = card.getBoundingClientRect();
        cachedRect = { left: r.left, top: r.top, width: r.width, height: r.height };
        startScrollX = window.scrollX;
        startScrollY = window.scrollY;

        curTiltX = 0;
        curTiltY = 0;
        card.setAttribute('data-tilt', 'on');
      }

      if (!cachedRect || cachedRect.width === 0 || cachedRect.height === 0) return;

      const currentLeft = cachedRect.left - (window.scrollX - startScrollX);
      const currentTop = cachedRect.top - (window.scrollY - startScrollY);
      const localX = clientX - currentLeft;
      const localY = clientY - currentTop;

      // Natural 100px Liquid Glass reflection glow — desktop fine pointer only
      if (enableGlow && document.documentElement.getAttribute('data-glass') === 'on') {
        card.style.setProperty('--mx', `${localX.toFixed(1)}px`);
        card.style.setProperty('--my', `${localY.toFixed(1)}px`);
        card.setAttribute('data-spotlight', 'on');
      } else {
        card.removeAttribute('data-spotlight');
      }

      const normX = Math.max(-0.5, Math.min(0.5, localX / cachedRect.width - 0.5));
      const normY = Math.max(-0.5, Math.min(0.5, localY / cachedRect.height - 0.5));
      const scaleFactor = cachedRect.width > 520 ? 0.55 : 1;
      targetTiltY = normX * MAX_TILT_DEG * 2 * scaleFactor;
      targetTiltX = -normY * MAX_TILT_DEG * 2 * scaleFactor;

      scheduleTick();
    };

    const scheduleRelease = () => {
      if (!activeCard) return;
      targetTiltX = 0;
      targetTiltY = 0;
      activeCard.removeAttribute('data-spotlight');
      scheduleTick();

      if (releaseTimer !== null) window.clearTimeout(releaseTimer);
      releaseTimer = window.setTimeout(() => {
        if (activeCard && targetTiltX === 0 && targetTiltY === 0) {
          clearStyles(activeCard);
          activeCard = null;
          cachedRect = null;
        }
        releaseTimer = null;
      }, 420);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!isFinePointer || (event.pointerType !== 'mouse' && event.pointerType !== 'pen')) {
        return;
      }
      const target = event.target as HTMLElement | null;
      const card = target?.closest<HTMLElement>('.card-surface') ?? null;
      if (!card) {
        if (activeCard) scheduleRelease();
        return;
      }
      enterCard(card, event.clientX, event.clientY, true);
    };

    const handlePointerLeave = () => {
      if (!isTouching) scheduleRelease();
    };

    // Mobile touch: smooth tilt ONLY (no glow, no elementFromPoint overhead)
    const handleTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      isTouching = true;
      const target = event.target as HTMLElement | null;
      const card = target?.closest<HTMLElement>('.card-surface') ?? null;
      if (card) enterCard(card, touch.clientX, touch.clientY, false);
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (!activeCard || !cachedRect) return;
      const touch = event.touches[0];
      if (!touch) return;
      enterCard(activeCard, touch.clientX, touch.clientY, false);
    };

    const handleTouchEnd = () => {
      isTouching = false;
      scheduleRelease();
    };

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave, { passive: true });
    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchmove', handleTouchMove, { passive: true });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });
    document.addEventListener('touchcancel', handleTouchEnd, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      if (releaseTimer !== null) window.clearTimeout(releaseTimer);
      clearStyles(activeCard);
      document.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
      document.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, []);
}
