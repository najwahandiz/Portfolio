'use client';
import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/data/projects';
import { germanProject } from '@/data/german';
import { Stack } from './stack';
import { Contact } from './chrome';
import { useLanguage } from './language';

export function CaseStudy({slug}:{slug:string}) {
  const {language,t}=useLanguage();
  const index=projects.findIndex(project=>project.slug===slug);
  const original=projects[index];
  const p=language==='de'?germanProject(original):original;
  const next=projects[(index+1)%projects.length];
  return <main id="main"><div className="shell"><header className="case-header"><Link className="text-link" href="/#work">← {t('All projects','Alle Projekte')}</Link><p className="eyebrow">{t('CASE STUDY','PROJEKT')} {String(index+1).padStart(2,'0')} / {p.category}</p><h1>{p.title}</h1><p className="case-intro">{p.description}</p></header>
    <div className="case-facts"><div><span className="eyebrow">{t('MY ROLE','MEINE ROLLE')}</span><p>{p.role}</p></div><div><span className="eyebrow">{t('CONTEXT','KONTEXT')}</span><p>{p.context}</p></div><div><span className="eyebrow">{t('PROJECT TYPE','PROJEKTART')}</span><p>{p.professional?t('Professional · Atirao','Beruflich · Atirao'):t('Learning project · Simplon','Lernprojekt · Simplon')}</p></div></div>
    <figure className="case-visual"><Image src={p.cover} alt={`${p.title}: ${p.caption}`} width={p.coverWidth} height={p.coverHeight} sizes="(max-width: 1200px) 95vw, 1200px" priority/><figcaption>{p.caption}</figcaption></figure>
    <div className="case-body"><aside><h2>{t('Built with','Technologien')}</h2><Stack names={p.technologies}/>{p.links.length>0&&<div className="case-links">{p.links.map(link=><a key={link.href} className="text-link" href={link.href} target="_blank" rel="noopener noreferrer">{link.label} <span aria-hidden="true">↗</span><span className="sr-only"> {t('(opens in a new tab)','(öffnet sich in einem neuen Tab)')}</span></a>)}</div>}{p.professional&&<p className="aside-note">{t('Professional work completed at Atirao. Contributions are described individually below.','Berufliche Arbeit bei Atirao. Meine Beiträge werden unten einzeln beschrieben.')}</p>}</aside>
    <div className="case-story">{p.slug==='at-workflow'&&<div className="credit-note">{t('ATworkflow was built by the team. My contributions focused on weekly timesheets and employee leave management, including leave balance calculations and their display.','ATworkflow wurde im Team entwickelt. Meine Beiträge konzentrierten sich auf wöchentliche Zeiterfassung und Urlaubsverwaltung, einschließlich der Berechnung und Anzeige von Urlaubssalden.')}</div>}{p.sections.map((section,i)=><section key={i}><span className="eyebrow">0{i+1}</span><h2>{section.title}</h2><p>{section.body}</p></section>)}</div></div>
    <Link className="next-project" href={`/projects/${next.slug}`}><span className="eyebrow">{t('NEXT CASE STUDY','NÄCHSTES PROJEKT')}</span><span>{next.title} <span aria-hidden="true">↗</span></span></Link></div><Contact/></main>;
}
