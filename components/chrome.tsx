'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { SectionFrame } from './section-frame';
import { AboutReveal } from './about-reveal';
import { useLanguage } from './language';
export function SkipLink(){const {t}=useLanguage();return <a href="#main" className="skip-link">{t('Skip to content','Zum Inhalt springen')}</a>}
export function Header(){
  const {t,language,setLanguage}=useLanguage();
  const [open,setOpen]=useState(false);
  useEffect(()=>{const onKey=(event:KeyboardEvent)=>{if(event.key==='Escape')setOpen(false)};window.addEventListener('keydown',onKey);return ()=>window.removeEventListener('keydown',onKey)},[]);
  return <header className="site-header"><div className="shell header-inner">
    <Link href="/" className="brand" onClick={()=>setOpen(false)} aria-label={t('Najwa Handiz home','Najwa Handiz Startseite')}><img src="/assets/nh-mark.png" width="43" height="43" alt=""/><span>Najwa Handiz<span className="brand-sub">{t('WEB DEVELOPER','WEBENTWICKLERIN')}</span></span></Link>
    <div className="header-actions"><div className="language-switch" role="group" aria-label={t('Language','Sprache')}><button type="button" lang="de" aria-pressed={language==='de'} onClick={()=>setLanguage('de')}>DE</button><span aria-hidden="true">|</span><button type="button" lang="en" aria-pressed={language==='en'} onClick={()=>setLanguage('en')}>EN</button></div><button className="mobile-menu-toggle" type="button" aria-expanded={open} aria-controls="main-navigation" aria-label={open?t('Close menu','Menü schließen'):t('Open menu','Menü öffnen')} onClick={()=>setOpen(!open)}><span aria-hidden="true" className={open?'menu-icon is-open':'menu-icon'}><i/><i/><i/></span></button></div>
    <nav id="main-navigation" className={open?'main-navigation is-open':'main-navigation'} aria-label={t('Main navigation','Hauptnavigation')}><a href="/#work" onClick={()=>setOpen(false)}>{t('Work','Projekte')}</a><a href="/#about" onClick={()=>setOpen(false)}>{t('About','Über mich')}</a><a href="/#technologies" onClick={()=>setOpen(false)}>Stack</a><a className="nav-contact" href="/#contact" onClick={()=>setOpen(false)}>{t('Let’s talk','Kontakt')}</a></nav>
  </div><noscript><style>{'@media(max-width:700px){.main-navigation{display:flex!important}.mobile-menu-toggle{display:none!important}}'}</style></noscript></header>
}
export function Footer(){const {t}=useLanguage();return <footer className="shell footer"><span>© 2026 Najwa Handiz</span><span>{t('Made with intention. Built for the web.','Mit Sorgfalt entwickelt. Für das Web gemacht.')}</span><a href="#top">{t('Back to top','Nach oben')} ↑</a></footer>}
export function Contact()
{const {t}=useLanguage();return <SectionFrame id="contact" className="contact" labelledBy="contact-title"><AboutReveal distance={55}>
    <div className="contact-content">
        <p className="eyebrow">{t('HAVE SOMETHING IN MIND?','EINE IDEE IM KOPF?')}</p>
        <h2 id="contact-title">{t('Good things start','Gute Ideen beginnen')}<br/>{t('with a ','mit einem ')}<em>{t('conversation.','Gespräch.')}</em></h2>
        <p>{t('I’m interested in junior web development roles,','Ich interessiere mich für Junior-Stellen in der Webentwicklung,')}<br className="desktop-break"/> {t('especially websites, frontend experiences, and dashboards.','insbesondere für Websites, Frontend und Dashboards.')}</p>
        <a className="contact-email-button" href="mailto:najwahandiz18@gmail.com">
            {/* <span className="contact-email-label">EMAIL ME</span> */}
            <span className="contact-email-address">najwahandiz18@gmail.com</span>
            <span className="contact-email-arrow" aria-hidden="true">&#8599;</span>
        </a>
        <div className="contact-socials">
            <a className="contact-social" href="https://www.linkedin.com/in/najwa-handiz-15450a201/" target="_blank" rel="noopener noreferrer"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.46 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.29 10.85H15.8V14.1c0-1.11-.02-2.54-1.55-2.54-1.55 0-1.79 1.21-1.79 2.46v4.73H9.51V9.2h2.83v1.3h.04c.39-.74 1.36-1.52 2.79-1.52 2.98 0 3.58 1.96 3.58 4.51v5.26Z"/></svg><span>LinkedIn</span><span aria-hidden="true">&#8599;</span><span className="sr-only"> {t('(opens in a new tab)','(öffnet sich in einem neuen Tab)')}</span></a><a className="contact-social" href="https://github.com/najwahandiz" target="_blank" rel="noopener noreferrer"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .8a11.4 11.4 0 0 0-3.6 22.2c.6.1.8-.2.8-.6v-2.2c-3.2.7-3.8-1.4-3.8-1.4-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.1.1 1.7 1.2 1.7 1.2 1 .1.5 2.1 3.4 1.3.1-.7.4-1.2.7-1.5-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0C17 5.2 18 5.5 18 5.5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v2.8c0 .4.2.7.8.6A11.4 11.4 0 0 0 12 .8Z"/></svg><span>GitHub</span><span aria-hidden="true">&#8599;</span><span className="sr-only"> {t('(opens in a new tab)','(öffnet sich in einem neuen Tab)')}</span></a></div></div></AboutReveal></SectionFrame>}
