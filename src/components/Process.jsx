import { useRef } from 'react';
import { motion as Motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import Tide from './Tide';

const steps = [
  ['Discovery', 'We ask who you want to reach, what they need and where they get stuck. Together we choose the problem to solve.'],
  ['Strategy', 'We turn that brief into a direction for your brand, the channels to use and a way to measure success.'],
  ['Creation', 'We put working prototypes, visuals and copy in your hands early, while there’s still room to experiment.'],
  ['Launch', 'We test the details, go live and follow how people respond. Those first reactions guide the next round of improvements.'],
];

function Step({ title, text, index, progress }) {
  const reduced = useReducedMotion();
  const start = index / steps.length;
  const y = useTransform(progress, [start, start + 0.23], [28, 0]);
  const opacity = useTransform(progress, [start, start + 0.17], [0.55, 1]);
  return (
    <Motion.li style={reduced ? undefined : { y, opacity }}>
      <span>0{index + 1}</span>
      <div><h3>{title}</h3><p>{text}</p></div>
    </Motion.li>
  );
}

export default function Process() {
  const section = useRef(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start 80%', 'end 65%'] });
  return (
    <section id="process" className="flow-process" ref={section}>
      <div className="process-art">
        <p className="eyebrow">03 / How we work</p>
        <h2>From idea<br/>to <em>launch.</em></h2>
        <Tide progress={scrollYProgress} />
      </div>
      <ol>
        {steps.map(([title, text], index) => (
          <Step key={title} title={title} text={text} index={index} progress={scrollYProgress} />
        ))}
      </ol>
    </section>
  );
}
