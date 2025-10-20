import { useEffect, useRef } from 'react';
import { useAppState } from '../state/store';

// Cursor speed, dwell time, and clicks subtly influence empathy level.
export function useEmotionSensors() {
  const { recordInteraction } = useAppState();
  const last = useRef<{ x: number; y: number; t: number } | null>(null);
  const dwellTimer = useRef<number | null>(null);

  useEffect(() => {
    function onMove(e: MouseEvent) {
      const now = performance.now();
      if (!last.current) {
        last.current = { x: e.clientX, y: e.clientY, t: now };
        return;
      }
      const dt = now - last.current.t;
      const dx = e.clientX - last.current.x;
      const dy = e.clientY - last.current.y;
      const v = Math.hypot(dx, dy) / Math.max(16, dt); // px/ms
      last.current = { x: e.clientX, y: e.clientY, t: now };
      const delta = v < 0.1 ? 0.002 : v > 1.0 ? -0.002 : 0;
      if (delta !== 0) recordInteraction(delta);
    }

    function onMouseDown() {
      recordInteraction(0.003);
    }

    function startDwell() {
      if (dwellTimer.current != null) return;
      dwellTimer.current = window.setInterval(() => recordInteraction(0.001), 2000);
    }
    function stopDwell() {
      if (dwellTimer.current != null) {
        clearInterval(dwellTimer.current);
        dwellTimer.current = null;
      }
    }

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('focus', startDwell);
    window.addEventListener('blur', stopDwell);
    startDwell();

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('focus', startDwell);
      window.removeEventListener('blur', stopDwell);
      stopDwell();
    };
  }, [recordInteraction]);
}
