// The clock and the pointer of the window on the home page's stage. A scene
// awaits `sleep` and `move` in turn; both run on one animation frame loop,
// which only advances while the player plays. Pausing therefore stops the
// pointer where it is, mid-move included, and playing carries on from there.

export interface DemoPoint {
  x: number;
  y: number;
}

type Task =
  | { kind: "sleep"; left: number; done: () => void }
  | { kind: "move"; from: DemoPoint; via: DemoPoint; to: DemoPoint; elapsed: number; ms: number; done: () => void };

// A hand starts a move quickly and takes its time arriving.
function ease(t: number) {
  const u = t ** 0.82;
  return u < 0.5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2;
}

// What a move counts for in the scene's length, however far the pointer
// goes, so that a scene is as long at one size of window as at another and
// its length is known before it plays.
export const DEMO_MOVE = 800;

export function useDemoPlayer(start: DemoPoint, onMove: (point: DemoPoint) => void, onTime: (time: number) => void) {
  const point = { ...start };
  // How far into the scene the player is: each sleep counts its milliseconds,
  // and each move counts DEMO_MOVE.
  let time = 0;
  let task: Task | undefined;
  let frame = 0;
  let last = 0;
  let playing = false;

  function finish() {
    const done = task?.done;
    task = undefined;
    done?.();
  }

  function step(now: number) {
    // A frame that took long, as after the tab was in the background, counts
    // as a short one, so the pointer never jumps.
    const elapsed = Math.min(now - last, 48);
    last = now;
    if (task?.kind === "sleep") {
      time += Math.min(elapsed, task.left);
      onTime(time);
      task.left -= elapsed;
      if (task.left <= 0) finish();
    } else if (task?.kind === "move") {
      const before = Math.min(task.elapsed / task.ms, 1);
      task.elapsed += elapsed;
      const t = Math.min(task.elapsed / task.ms, 1);
      time += (t - before) * DEMO_MOVE;
      onTime(time);
      const p = ease(t);
      const q = 1 - p;
      point.x = q * q * task.from.x + 2 * q * p * task.via.x + p * p * task.to.x;
      point.y = q * q * task.from.y + 2 * q * p * task.via.y + p * p * task.to.y;
      onMove(point);
      if (t >= 1) finish();
    }
    if (playing) frame = requestAnimationFrame(step);
  }

  return {
    /** Where the pointer is now. */
    point,

    /** Starts the scene's time again from nothing. */
    rewind() {
      time = 0;
      onTime(0);
    },

    play() {
      if (playing) return;
      playing = true;
      last = performance.now();
      frame = requestAnimationFrame(step);
    },

    pause() {
      playing = false;
      cancelAnimationFrame(frame);
    },

    /** Stops for good: what the scene awaits never arrives. */
    stop() {
      playing = false;
      cancelAnimationFrame(frame);
      task = undefined;
    },

    sleep(ms: number) {
      return new Promise<void>((done) => {
        task = { kind: "sleep", left: ms, done };
      });
    },

    /** Moves the pointer along a slight arc, taking longer the further it goes. */
    move(to: DemoPoint, ms?: number) {
      const from = { ...point };
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      const distance = Math.hypot(dx, dy);
      const via = { x: from.x + dx / 2 - dy * 0.09, y: from.y + dy / 2 + dx * 0.09 };
      return new Promise<void>((done) => {
        task = {
          kind: "move",
          from,
          via,
          to: { ...to },
          elapsed: 0,
          ms: ms ?? Math.min(Math.max(280 + distance * 1.05, 420), 1050),
          done,
        };
      });
    },
  };
}
