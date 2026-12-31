import { RefObject, useLayoutEffect } from 'react';

// Keep a single, keyboard-dismissable panel next to the player control.
export function useRoomPanel(
  panel: RefObject<HTMLElement>,
  anchor: HTMLElement,
  close: () => void,
  focusTarget?: RefObject<HTMLElement>,
) {
  useLayoutEffect(() => {
    const box = panel.current!;
    function position() {
      const rect = anchor.getBoundingClientRect();
      const left = Math.max(
        10,
        Math.min(innerWidth - box.offsetWidth - 10, rect.left - 54),
      );
      const top = Math.max(
        10,
        Math.min(innerHeight - box.offsetHeight - 10, rect.bottom + 10),
      );
      box.style.left = left + 'px';
      box.style.top = top + 'px';
    }
    function outside(e: Event) {
      if (!box.contains(e.target as Node) && !anchor.contains(e.target as Node))
        close();
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape' && !e.isComposing) {
        e.preventDefault();
        e.stopPropagation();
        close();
        anchor.focus({ preventScroll: true });
      }
    }
    position();
    (focusTarget?.current || box).focus({ preventScroll: true });
    document.addEventListener('keydown', escape, true);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    window.addEventListener('resize', position);
    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(position)
        : undefined;
    observer?.observe(box);
    observer?.observe(anchor);
    return () => {
      observer?.disconnect();
      document.removeEventListener('keydown', escape, true);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      window.removeEventListener('resize', position);
    };
  }, [anchor, close, focusTarget, panel]);
}
