import { useRef, useCallback } from 'react';

const MIN_SWIPE_DISTANCE = 52;
const HORIZONTAL_DOMINANCE_RATIO = 1.35;
const MAX_SWIPE_DURATION_MS = 900;

const INTERACTIVE_SELECTOR =
  'button, a, input, textarea, select, label, [role="button"], [data-swipe-ignore="true"]';

/**
 * Detects intentional horizontal touch swipes for page-to-page navigation
 * without interfering with normal taps, buttons, links, or nested carousels.
 */
export function useHorizontalSwipe({
  onSwipeLeft,
  onSwipeRight,
  disabled = false,
}) {
  const gestureRef = useRef({
    tracking: false,
    startX: 0,
    startY: 0,
    startTime: 0,
    lastX: 0,
    lastY: 0,
  });

  const handleTouchStart = useCallback(
    (event) => {
      if (disabled || event.touches.length !== 1) {
        gestureRef.current.tracking = false;
        return;
      }

      const target = event.target;
      if (
        target instanceof Element &&
        target.closest(INTERACTIVE_SELECTOR)
      ) {
        gestureRef.current.tracking = false;
        return;
      }

      const touch = event.touches[0];
      gestureRef.current = {
        tracking: true,
        startX: touch.clientX,
        startY: touch.clientY,
        startTime: Date.now(),
        lastX: touch.clientX,
        lastY: touch.clientY,
      };
    },
    [disabled]
  );

  const handleTouchMove = useCallback((event) => {
    if (!gestureRef.current.tracking) return;
    if (event.touches.length !== 1) {
      gestureRef.current.tracking = false;
      return;
    }

    const touch = event.touches[0];
    gestureRef.current.lastX = touch.clientX;
    gestureRef.current.lastY = touch.clientY;
  }, []);

  const handleTouchEnd = useCallback(
    (event) => {
      const { tracking, startX, startY, startTime, lastX, lastY } =
        gestureRef.current;
      gestureRef.current.tracking = false;

      if (!tracking || disabled) return;

      const changedTouch = event.changedTouches?.[0];
      const endX = changedTouch ? changedTouch.clientX : lastX;
      const endY = changedTouch ? changedTouch.clientY : lastY;

      const dx = endX - startX;
      const dy = endY - startY;
      const absDx = Math.abs(dx);
      const absDy = Math.abs(dy);
      const elapsed = Date.now() - startTime;

      if (elapsed > MAX_SWIPE_DURATION_MS) return;
      if (absDx < MIN_SWIPE_DISTANCE) return;
      if (absDx < absDy * HORIZONTAL_DOMINANCE_RATIO) return;

      if (dx < 0) {
        onSwipeLeft?.();
      } else {
        onSwipeRight?.();
      }
    },
    [disabled, onSwipeLeft, onSwipeRight]
  );

  const handleTouchCancel = useCallback(() => {
    gestureRef.current.tracking = false;
  }, []);

  return {
    onTouchStart: handleTouchStart,
    onTouchMove: handleTouchMove,
    onTouchEnd: handleTouchEnd,
    onTouchCancel: handleTouchCancel,
  };
}
