/**
 * Lock page scale so the site behaves like a native app (no pinch / double-tap zoom).
 */
export function preventZoom() {
  const blockMultiTouch = (e) => {
    if (e.touches && e.touches.length > 1) {
      e.preventDefault();
    }
  };

  const blockPinchGesture = (e) => {
    e.preventDefault();
  };

  const blockCtrlWheel = (e) => {
    if (e.ctrlKey) {
      e.preventDefault();
    }
  };

  let lastTouchEnd = 0;
  const blockDoubleTap = (e) => {
    const now = Date.now();
    if (now - lastTouchEnd <= 320) {
      e.preventDefault();
    }
    lastTouchEnd = now;
  };

  document.addEventListener("touchmove", blockMultiTouch, { passive: false });
  document.addEventListener("gesturestart", blockPinchGesture, { passive: false });
  document.addEventListener("gesturechange", blockPinchGesture, { passive: false });
  document.addEventListener("gestureend", blockPinchGesture, { passive: false });
  document.addEventListener("touchend", blockDoubleTap, { passive: false });
  document.addEventListener("wheel", blockCtrlWheel, { passive: false });

  return () => {
    document.removeEventListener("touchmove", blockMultiTouch);
    document.removeEventListener("gesturestart", blockPinchGesture);
    document.removeEventListener("gesturechange", blockPinchGesture);
    document.removeEventListener("gestureend", blockPinchGesture);
    document.removeEventListener("touchend", blockDoubleTap);
    document.removeEventListener("wheel", blockCtrlWheel);
  };
}
