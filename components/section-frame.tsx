'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { useLanguage } from './language';

/** Shared, scroll-driven light trails keep each chapter part of the same scene. */
export function SectionFrame({ id, className, children, labelledBy }: {
  id: string; className: string; children: React.ReactNode; labelledBy: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const {t} = useLanguage();
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 10%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 28, restDelta: .001 });
  const y = useTransform(progress, [0, 1], [32, -12]);
  const scaleX = useTransform(progress, [0, 1], [.85, 1.08]);
  const opacity = useTransform(progress, [0, .6, 1], [.35, 1, .85]);
  const chapter = id === 'work' ? ['02', t('Selected work','Ausgewählte Projekte'), t('From experience to ideas','Von Erfahrung zu Ideen')] : id === 'technologies' ? ['03', t('My toolkit','Meine Werkzeuge'), t('What I build with','Womit ich entwickle')] : ['04', t('Let’s connect','Kontakt'), t('Your next idea starts here','Ihre nächste Idee beginnt hier')];
  return <section ref={ref} id={id} className={`section-frame ${className}`} aria-labelledby={labelledBy}>
    <div className="section-transition" aria-hidden="true">
    <div className="section-light">
      <motion.svg viewBox="0 0 1440 180" preserveAspectRatio="none" style={reduced ? undefined : { y, scaleX, opacity }}>
        {Array.from({length:12}, (_, i) => <path key={i} d={`M -80 ${35+i*6} C 350 ${210+i*3}, 900 ${-90+i*9}, 1520 ${65+i*6}`} fill="none" stroke={i%3===0?'#e7a7ce':i%3===1?'#b699f5':'#8ba9ec'} strokeOpacity={i % 4 === 0 ? '.8' : '.38'} strokeWidth={i % 4 === 0 ? '1.5' : '.8'} />)}
      </motion.svg>
    </div>
    <div className="section-chapter shell"><span>{chapter[0]} / {chapter[1]}</span><motion.i style={reduced ? undefined : { scaleX: progress }} /><span>{chapter[2]} <b>↘</b></span></div>
    </div>
    <div className="shell section-frame-content">{children}</div>
  </section>;
}
