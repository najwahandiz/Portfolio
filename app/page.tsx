'use client';
import Image from 'next/image';
import { projects } from '@/data/projects';
import { germanProject } from '@/data/german';
import { technologyGroups } from '@/data/technologies';
import { Stack } from '@/components/stack';
import { Hero } from '@/components/hero';
import { AboutReveal } from '@/components/about-reveal';
import { AboutSection } from '@/components/about-section';
import { Journey } from '@/components/journey';
import { ProjectCard } from '@/components/project-card';
import { Contact } from '@/components/chrome';
import { SectionFrame } from '@/components/section-frame';
import { useLanguage } from '@/components/language';

const germanGroups = [
  ['Frontend','Für responsive Oberflächen und interaktive Dashboards.'],
  ['Backend & APIs','Um Oberflächen, Anwendungslogik und Datenbanken zu verbinden.'],
  ['KI & Automatisierung','Um KI-Empfehlungen und automatisierte Workflows zu verbinden.'],
  ['Analyse & Tracking','Um Websiteaktivität, Suchsichtbarkeit und Performance zu messen.'],
  ['Versionskontrolle & Tests','Um Änderungen zu verfolgen und Anwendungen zu prüfen.']
];
export default function Home(){
 const {language,t}=useLanguage();
 const items=language==='de'?projects.map(germanProject):projects;
 return <main id="main">
 <Hero />
 <AboutSection><div className="shell about-grid"><AboutReveal distance={64}><div className="portrait-column"><div className="portrait-frame"><span className="portrait-corner" aria-hidden="true">NH / 01</span><Image src="/CV_photo_second.jpg" alt={t('Portrait of Najwa Handiz','Porträt von Najwa Handiz')} width={1000} height={1250} sizes="(max-width: 700px) 90vw, 36vw"/></div><div className="portrait-note"><span className="status-dot" /> NAJWA HANDIZ<span>{t('WEB DEVELOPMENT','WEBENTWICKLUNG')}</span></div></div></AboutReveal><AboutReveal distance={40}><div className="about-copy">
 <p className="eyebrow">01 / {t('THE PERSON BEHIND THE CODE','DIE PERSON HINTER DEM CODE')}</p><h2 id="about-title">{t('Curious mind.','Neugierig denken.')}<br/><em>{t('Intentional work.','Bewusst entwickeln.')}</em></h2>
 <p className="about-lead">{t('Hi, I’m Najwa — a full-stack web developer with a focus on frontend development.','Hallo, ich bin Najwa – Full-Stack-Webentwicklerin mit Schwerpunkt Frontend.')}</p>
 <p>{t('I build responsive websites and interactive dashboards that help people navigate content, explore data, and complete everyday tasks. I care about how a website feels, how clearly it communicates, and how well it works.','Ich entwickle responsive Websites und interaktive Dashboards, die Menschen beim Navigieren, Erkunden von Daten und Erledigen alltäglicher Aufgaben unterstützen. Dabei achte ich auf eine klare, angenehme und funktionierende Benutzeroberfläche.')}</p>
 <p>{t('My work connects business websites, conversion tracking, and automation. I also integrate AI into practical experiences, from product recommendations to answering questions about uploaded documents.','Meine Arbeit verbindet Unternehmenswebsites, Conversion-Tracking und Automatisierung. Außerdem integriere ich KI in praktische Anwendungen – von Produktempfehlungen bis zur Beantwortung von Fragen zu hochgeladenen Dokumenten.')}</p>
 <a className="cv-download" href="/cv/Najwa-Handiz-Ausbildung-DE.pdf" download="Najwa-Handiz-Ausbildung-DE.pdf"><span className="cv-button-label">{t('Download My CV (German)','Lebenslauf herunterladen (Deutsch)')}</span><span className="cv-download-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v12m-4-4 4 4 4-4M5 16v4h14v-4"/></svg></span></a>
 <div className="languages"><span>{t('ARABIC','ARABISCH')} <b>{t('Native','Muttersprache')}</b></span><span>{t('FRENCH','FRANZÖSISCH')} <b>{t('Fluent','Fließend')}</b></span><span>{t('ENGLISH','ENGLISCH')} <b>{t('Fluent','Fließend')}</b></span><span><span lang="de">DEUTSCH</span> <b>B1 · {t('ÖSD certificate','ÖSD-Zertifikat')}</b></span></div></div></AboutReveal></div><Journey /></AboutSection>
 <SectionFrame id="work" className="section work" labelledBy="work-title"><AboutReveal distance={36}><div className="section-heading"><div><p className="eyebrow">02 / {t('SELECTED WORK','AUSGEWÄHLTE PROJEKTE')}</p><h2 id="work-title">{t('Ideas made','Ideen werden')} <em>{t('real.','Wirklichkeit.')}</em></h2></div><p>{t('Websites, workflows, and tools.','Websites, Workflows und Tools.')}<br/>{t('A closer look at what I build.','Ein Einblick in meine Arbeit.')}</p></div></AboutReveal>
 <AboutReveal distance={28}><div className="work-label professional-label"><div><p className="work-group-kicker">01 / {t('INDUSTRY EXPERIENCE','BERUFSERFAHRUNG')}</p><h3>{t('Professional Work','Berufliche Projekte')}<span aria-hidden="true">.</span></h3></div><p className="work-group-description">ATIRAO &middot; 2026 &ndash; {t('Present','heute')}<br/>{t('Built in a professional environment.','Entwickelt im beruflichen Umfeld.')}</p></div></AboutReveal><div className="internship-grid">{items.filter(p=>p.professional).map((p,i)=><ProjectCard key={p.slug} project={p} index={i}/>)}</div>
 <AboutReveal distance={28}><div className="work-label personal-label" id="projects"><div><p className="work-group-kicker">02 / {t('EXPLORATION & PRACTICE','AUSPROBIEREN & ÜBEN')}</p><h3>{t('Learning Projects','Lernprojekte')}<span aria-hidden="true">.</span></h3></div><p className="work-group-description">{t('Practical projects at Simplon Maghreb.','Praxisprojekte bei Simplon Maghreb.')}<br/>{t('Learning one build at a time.','Lernen mit jedem Projekt.')}</p></div></AboutReveal><div className="personal-grid">{items.filter(p=>!p.professional).map((p,i)=><ProjectCard key={p.slug} project={p} index={i}/>)}</div></SectionFrame>
 <SectionFrame id="technologies" className="section technologies" labelledBy="toolkit-title"><AboutReveal distance={36}><div className="section-heading"><div><p className="eyebrow">03 / {t('MY TOOLKIT','MEINE WERKZEUGE')}</p><h2 id="toolkit-title">{t('The tools behind','Die Werkzeuge hinter')}<br/><em>{t('the ideas.','den Ideen.')}</em></h2></div><p>{t('A practical stack for building,','Ein praktischer Stack zum Entwickeln,')}<br/>{t('connecting, and understanding.','Verbinden und Verstehen.')}</p></div></AboutReveal><div className="tech-groups">{technologyGroups.map((group,i)=><AboutReveal key={group.title} distance={32}><div className="tech-group"><div><span className="micro">0{i+1}</span><div><h3>{language==='de'?germanGroups[i][0]:group.title}</h3><p className="tech-purpose">{language==='de'?germanGroups[i][1]:group.purpose}</p></div></div><Stack names={group.names} labeled/></div></AboutReveal>)}</div></SectionFrame><Contact/>
 </main>;
}
