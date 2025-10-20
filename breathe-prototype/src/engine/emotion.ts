import { useEffect, useRef } from "react";
import { useStore } from "../store/store";

export function useEmotionSensors() {
  const { updateEmpathy, recordEmotion } = useStore();
  const lastPos = useRef<{ x: number; y: number; t: number } | null>(null);
  const dwellRef = useRef<{ t: number; active: boolean }>({ t: 0, active: false });

  useEffect(() => {
    function onMove(e: MouseEvent) {
      const now = performance.now();
      if (lastPos.current) {
        const dx = e.clientX - lastPos.current.x;
        const dy = e.clientY - lastPos.current.y;
        const dt = now - lastPos.current.t;
        const speed = Math.hypot(dx, dy) / Math.max(1, dt); // px per ms
        const empathyDelta = speed < 0.2 ? 0.02 : speed < 1 ? 0.005 : -0.01;
        updateEmpathy(empathyDelta);
        recordEmotion({ t: Date.now(), value: Math.max(0, Math.min(1, (speed < 0.2 ? 0.8 : speed < 1 ? 0.6 : 0.3))), tone: "neutral" });
      }
      lastPos.current = { x: e.clientX, y: e.clientY, t: now };
    }

    function onMouseDown() {
      dwellRef.current = { t: performance.now(), active: true };
    }
    function onMouseUp() {
      if (dwellRef.current.active) {
        const dur = performance.now() - dwellRef.current.t;
        const empathyDelta = dur > 600 ? 0.5 : dur > 250 ? 0.2 : 0.05;
        updateEmpathy(empathyDelta);
        dwellRef.current.active = false;
      }
    }

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [updateEmpathy, recordEmotion]);
}
