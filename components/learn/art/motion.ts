// The app's calm clock (path_art_view.dart) for a canvas in the browser.

/**
 * Calls `frame` with the seconds that have run, at most `fps` times a second.
 * Stands still while `visible` is off, in a hidden tab and when the reader asks
 * for less motion. Returns the controls; call `stop` to clean up.
 */
export function calmClock(fps: number, frame: (t: number) => void) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let handle = 0;
  let time = 0;
  let base = 0;
  let started = -1;

  const tick = (stamp: number) => {
    if (started < 0) started = stamp;
    const now = base + (stamp - started) / 1000;
    // Half a display frame of slack, or 30 fps turns into 20.
    if (now - time >= 1 / fps - 0.008) {
      time = now;
      frame(time);
    }
    handle = requestAnimationFrame(tick);
  };

  const update = () => {
    const on = visible && !reduced.matches && !document.hidden;
    if (on === (handle !== 0)) return;
    if (on) {
      base = time;
      started = -1;
      handle = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(handle);
      handle = 0;
    }
  };

  document.addEventListener('visibilitychange', update);
  reduced.addEventListener('change', update);

  return {
    time: () => time,
    setVisible(on: boolean) {
      visible = on;
      update();
    },
    stop() {
      visible = false;
      update();
      document.removeEventListener('visibilitychange', update);
      reduced.removeEventListener('change', update);
    },
  };
}

/** Calls `redraw` when the site switches between light and dark. */
export function onThemeChange(redraw: () => void): () => void {
  const observer = new MutationObserver(redraw);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] });
  return () => observer.disconnect();
}
