'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { HeroBackground } from './hero-background';
import { useLanguage } from './language';

export function Hero() {
  const { t } = useLanguage();
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const opacity = useTransform(scrollYProgress, [0, .65], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, .94]);
  return <section ref={ref} className="hero" aria-labelledby="hero-title">
    <HeroBackground />
    <motion.div className="hero-content shell" style={reduced ? undefined : { y, opacity, scale }}>
      <p className="hero-kicker"><span className="status-dot" /> {t('JUNIOR WEB DEVELOPER','JUNIOR-WEBENTWICKLERIN')} <span className="kicker-divider">/</span> {t('CASABLANCA, MOROCCO','CASABLANCA, MAROKKO')}</p>
      <p className="hero-name">Najwa Handiz<span aria-hidden="true">.</span></p>
      <h1 id="hero-title"><span className="hero-title-line">{t('I build websites that','Ich entwickle Websites,')}</span><span className="hero-title-line hero-title-muted">{t('bring your brand to life.','die Ihre Marke zum Leben erwecken.')}</span></h1>
      <p className="hero-description">{t('Thoughtful interfaces. Purposeful experiences.','Durchdachte Oberflächen. Sinnvolle Erlebnisse.')}<br />{t('Websites, dashboards, and workflows built to make a difference.','Websites, Dashboards und Workflows mit Mehrwert.')}</p>
      <div className="hero-actions">
        <a className="button hero-work" href="#work">{t('Explore my work','Meine Projekte ansehen')}</a>
        <a className="button hero-contact" href="#contact">{t('Let’s talk','Kontakt')}</a>
      </div>
    </motion.div>
    <noscript><style>{`.hero-content,.hero-content *{animation:none!important;opacity:1!important;transform:none!important}`}</style></noscript>
  </section>;
}
