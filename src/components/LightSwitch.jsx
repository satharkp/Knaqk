import { useRef } from 'react';
import { animate, motion as Motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

const TUG_PX = 5;

export default function LightSwitch({ toggleTheme, theme }) {
  const gesture = useRef(null);
  const hint = theme === 'dark' ? 'Turn on' : 'Turn off';
  const distance = useMotionValue(0);
  const spring = useSpring(distance, { stiffness: 440, damping: 21 });
  const reduced = useReducedMotion();

  function start(event) {
    if (!event.isPrimary || event.button !== 0) return;
    distance.stop();
    gesture.current = { id: event.pointerId, start: event.clientY, switched: false };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function move(event) {
    const pull = gesture.current;
    if (pull?.id !== event.pointerId) return;
    const dy = Math.max(0, event.clientY - pull.start);
    distance.set(Math.min(22, dy));
    // Latch on the first short tug, even if the ring comes back up before release.
    if (!pull.switched && dy >= TUG_PX) {
      pull.switched = true;
      toggleTheme(event);
    }
  }

  function release(event) {
    if (gesture.current?.id !== event.pointerId) return;
    gesture.current = null;
    distance.set(0);
  }

  function tap(event) {
    if (!reduced) animate(distance, [0, 9, 0], { duration: 0.2, ease: 'easeOut' });
    toggleTheme(event);
  }

  function finish(event) {
    const pull = gesture.current;
    if (pull?.id !== event.pointerId) return;
    release(event);
    if (!pull.switched) tap(event);
  }

  function activate(event) {
    // Pointer gestures are handled above. Native keyboard and assistive clicks have no click count.
    if (event.detail === 0) tap(event);
  }

  return (
    <div className="pull-cord">
      <span className="cord-hint" aria-hidden="true">{hint}</span>
      <div className="cord-section">
        <div className="cord-section">
          <Motion.div className="cord-section" style={{ '--extension': reduced ? distance : spring }}>
            <button
              type="button"
              aria-label={hint + ' the light'}
              onPointerDown={start}
              onPointerMove={move}
              onPointerUp={finish}
              onLostPointerCapture={release}
              onPointerCancel={release}
              onClick={activate}
            >
              <span className="pull-ring" aria-hidden="true" />
            </button>
          </Motion.div>
        </div>
      </div>
    </div>
  );
}
