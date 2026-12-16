import { useRef, useState } from 'react';
import LightField from './LightField';
import OpeningSequence from './OpeningSequence';
import { Link, useLocation, useNavigationType } from 'react-router-dom';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { useInView, useMotionValue, useSpring, useReducedMotion, useScroll, useTransform, motion as Motion } from 'framer-motion';

const introduction = 'We’re a creative studio in Kerala building brand identities, websites and campaigns.';

const ideas = [
  { service: 'Web Development', label: 'Websites', path: '/web-development', text: 'What if shoppers could design their own sneakers and see each colour change in 3D?' },
  { service: 'Branding', path: '/branding', text: 'What if every bag of coffee had a label illustrated by someone from the town where it grew?' },
  { service: 'Marketing', path: '/marketing', text: 'What if your customers picked the next flavour and came back to see their vote on the menu?' },
  { service: 'Advertising', path: '/advertising', text: 'What if a rainy day turned your digital billboard into a live ad for hot chocolate?' },
];

// Percentages keep the field evenly distributed as the viewport changes.
const sparks = Array.from({ length: 44 }, (_, i) => ({
  left: Math.random() * 100 + '%',
  top: Math.random() * 110 + '%',
  width: 2 + i % 4 + 'px',
  animationDelay: -Math.random() * 15 + 's',
  animationDuration: 10 + i % 11 + 's',
  '--drift': Math.random() * 100 - 50 + 'px',
}));

const Hero = () => {
  const targetRef = useRef(null);
  const inView = useInView(targetRef, { initial: true });
  const bulbRef = useRef(null);
  const { hash } = useLocation();
  const navigation = useNavigationType();
  const reducedMotion = useReducedMotion();
  const [playIntro] = useState(navigation === 'POP' && !hash && !reducedMotion);
  const reveal = playIntro ? 1.35 : 0;
  const [ideaIndex, setIdeaIndex] = useState(-1);
  const idea = ideas[ideaIndex];
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const glowX = useSpring(x, { stiffness: 110, damping: 23 });
  const glowY = useSpring(y, { stiffness: 110, damping: 23 });
  const glow = useSpring(0, { stiffness: 90, damping: 22 });

  function followPointer(event) {
    if (reducedMotion || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - rect.left);
    y.set(event.clientY - rect.top);
    glow.set(1);
  }

  const { scrollYProgress } = useScroll({ target: targetRef, offset: ["start start", "end start"] });
  const scrollOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scrollScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  return (
    <section
      id="home"
      ref={targetRef}
      onPointerMove={followPointer}
      onPointerLeave={() => glow.set(0)}
      className="relative w-full min-h-[100svh] pt-20 pb-6 flex flex-col items-center justify-center overflow-hidden bg-[var(--color-bg-primary)] transition-colors duration-500"
    >
      <Motion.div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        data-paused={!inView}
        initial={playIntro ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.85 }}
      >
        <LightField x={glowX} y={glowY} phase={ideaIndex + 1} progress={scrollYProgress} />
        {!reducedMotion && sparks.map((style, i) => <span key={i} className="hero-spark" style={style} />)}
      </Motion.div>

      <div className="hero-veil absolute inset-0 pointer-events-none"></div>

      <Motion.div
        aria-hidden="true"
        className="absolute top-0 left-0 -ml-48 -mt-48 size-96 rounded-full pointer-events-none"
        style={{ x: glowX, y: glowY, opacity: glow, background: 'radial-gradient(circle, #ff95351f, transparent 70%)' }}
      />

      <Motion.div
        style={reducedMotion ? undefined : { opacity: scrollOpacity, scale: scrollScale }}
        className="hero-content z-10 w-full flex flex-col items-center text-center px-4 max-w-5xl relative [--bulb-size:6rem] xs:[--bulb-size:8rem] md:[--bulb-size:clamp(8rem,20dvh,12rem)] pt-[var(--bulb-size)]"
      >
        <OpeningSequence
          bulbRef={bulbRef}
          play={playIntro}
          ideaIndex={ideaIndex}
          onSpark={() => setIdeaIndex(index => (index + 1) % ideas.length)}
        />

        <Motion.h1
          className="studio-title mt-8 md:mt-9 font-brand font-bold text-[var(--color-text-primary)] tracking-tighter mb-2"
          initial={{ y: 18, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: reveal, duration: 0.6, ease: "easeOut" }}
        >
          KNA<span className="wordmark-q text-[var(--color-brand-orange)]">Q</span>K
        </Motion.h1>

        <Motion.p
          className="text-sm xs:text-base md:text-xl text-[var(--color-text-secondary)] font-inter tracking-[0.1em] xs:tracking-[0.2em] uppercase mb-1"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: reveal + 0.12, duration: 0.55 }}
        >
          Illuminating <span className="text-[var(--color-accent-ink)] font-bold">Ideas</span>
        </Motion.p>

        <Motion.div
          className="w-full max-w-xl px-2"
          initial={playIntro ? { opacity: 0, y: 12 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reveal + 0.22, duration: 0.55 }}
        >
          <div id="hero-idea" aria-live="polite" aria-atomic="true">
            <Motion.div
              key={ideaIndex}
              initial={reducedMotion ? false : { opacity: 0, y: 7 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
            >
              <p className="min-h-6 text-xs font-semibold uppercase tracking-widest text-[var(--color-text-primary)]">
                {idea && `Idea 0${ideaIndex + 1} / 0${ideas.length} · ${idea.service}`}
              </p>
              <div className="grid text-balance text-[var(--color-text-secondary)] text-base xs:text-lg leading-relaxed">
                {/* Reserve the tallest line wrap so each press leaves the bulb in place. */}
                {[introduction, ...ideas.map(item => item.text)].map((text, index) => (
                  <p
                    key={text}
                    aria-hidden={index !== ideaIndex + 1}
                    className="col-start-1 row-start-1 self-center aria-hidden:invisible"
                  >
                    {text}
                  </p>
                ))}
              </div>
            </Motion.div>
          </div>
          <div className="hero-links">
            <Link
              to={idea?.path ?? '/#services'}
              className="inline-flex items-center justify-center gap-2 mt-5 px-6 py-4 bg-[var(--color-brand-orange)] text-black font-bold rounded-full hover:bg-[#ffaf67] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500 transition-colors"
            >
              {idea ? `Explore ${idea.label ?? idea.service}` : 'Explore Services'}
              <ArrowUpRight size={18} />
            </Link>
            <Link to="/#work" className="make-poster">Make a poster <ArrowUpRight size={18} /></Link>
          </div>
          <div className="grid h-11 place-items-center">
            {idea && (
              <button
                type="button"
                className="inline-flex items-center gap-1.5 h-11 px-3 text-sm cursor-pointer text-[var(--color-text-secondary)] hover:underline"
                onClick={() => {
                  setIdeaIndex(-1);
                  bulbRef.current?.focus({ preventScroll: true });
                }}
              >
                <RotateCcw size={13} /> Reset
              </button>
            )}
          </div>
        </Motion.div>
      </Motion.div>
    </section>
  );
};

export default Hero;
