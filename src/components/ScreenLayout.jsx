import React, { useEffect } from 'react';
import { getAdjacentRoutes } from '../routes/routes';
import { useHorizontalSwipe } from '../hooks/useHorizontalSwipe';
import CompactFooterNav from './CompactFooterNav';
import '../styles/screen-layout.css';

export default function ScreenLayout({
  activeRoute,
  transitionDir = 'none',
  disableSwipe = false,
  onNavigate,
  onEmailPendingClick,
  children,
}) {
  const { prev, next } = getAdjacentRoutes(activeRoute);

  const handleSwipeLeft = () => {
    if (next) {
      onNavigate(next.path, 'next');
    }
  };

  const handleSwipeRight = () => {
    if (prev) {
      onNavigate(prev.path, 'prev');
    }
  };

  const swipeHandlers = useHorizontalSwipe({
    onSwipeLeft: handleSwipeLeft,
    onSwipeRight: handleSwipeRight,
    disabled: disableSwipe,
  });

  // Keyboard arrow navigation for desktop accessibility
  useEffect(() => {
    if (disableSwipe) return undefined;

    const handleKeyDown = (event) => {
      const activeTag = document.activeElement?.tagName;
      if (
        activeTag === 'INPUT' ||
        activeTag === 'TEXTAREA' ||
        activeTag === 'SELECT' ||
        document.activeElement?.isContentEditable
      ) {
        return;
      }
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (event.key === 'ArrowRight' && next) {
        event.preventDefault();
        onNavigate(next.path, 'next');
      } else if (event.key === 'ArrowLeft' && prev) {
        event.preventDefault();
        onNavigate(prev.path, 'prev');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [disableSwipe, next, prev, onNavigate]);

  const animClass =
    transitionDir === 'next'
      ? 'screen-stage--from-right'
      : transitionDir === 'prev'
      ? 'screen-stage--from-left'
      : 'screen-stage--fade';

  return (
    <div className="screen-viewport" {...swipeHandlers}>
      <div className="screen-frame">
        <div
          key={activeRoute}
          className={`screen-stage ${animClass}`}
          data-active-route={activeRoute}
        >
          {children}
        </div>

        <CompactFooterNav
          activeRoute={activeRoute}
          onNavigate={onNavigate}
          onEmailPendingClick={onEmailPendingClick}
        />
      </div>
    </div>
  );
}
