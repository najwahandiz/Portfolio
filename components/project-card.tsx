'use client';
import Link from 'next/link';
import type { Project } from '@/data/projects';
import Image from 'next/image';
import { Reveal } from './motion';
import { ProjectSurface } from './project-surface';
import { Stack } from './stack';
import { useLanguage } from './language';

const summaries: Record<string, string> = {
  'at-workflow': 'A team-built CRM. My contribution: weekly timesheets and employee leave management.',
  'at-boost': 'A responsive business website developed with a Laravel backend in coordination with the technical lead.',
};

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const {language,t}=useLanguage();
  const learning = !project.professional;
  const live = project.links.find(link => !link.href.includes('github.com'));
  return <Reveal index={index}>
    <ProjectSurface variant={learning ? 'learning' : 'internship'}>
      {learning && <span className="learning-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>}
      <Link className="project-thumbnail" href={`/projects/${project.slug}`} aria-label={t(`Explore ${project.title}`,`${project.title} ansehen`)}>
        <Image src={project.cover} alt={`${project.title} — ${project.caption}`} width={project.coverWidth} height={project.coverHeight} sizes={learning ? '(max-width: 700px) 85vw, 220px' : '(max-width: 700px) 90vw, 42vw'} />
      </Link>
      <div className="project-summary">
        <p className="project-kind">{project.category}</p>
        <h3><Link href={`/projects/${project.slug}`}>{project.title}<span className="project-open" aria-hidden="true">↗</span></Link></h3>
        <p className="project-excerpt">{language==='de' ? project.description : summaries[project.slug] || project.description}</p>
      </div>
      <div className="project-technologies"><Stack names={project.technologies} compact />{live && <a className="project-demo-link" href={live.href} target="_blank" rel="noopener noreferrer" aria-label={`${learning ? t('Live demo','Live-Demo') : t('Live website','Website')}: ${project.title} ${t('(opens in a new tab)','(öffnet sich in einem neuen Tab)')}`}>{learning ? t('Live demo','Live-Demo') : t('Live website','Website')} <span aria-hidden="true">&#8599;</span></a>}</div>
    </ProjectSurface>
  </Reveal>;
}
