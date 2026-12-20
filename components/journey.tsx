'use client';
import { journey } from '@/data/journey';
import { germanJourney } from '@/data/german';
import { useLanguage } from './language';
import { JourneyExperience } from './journey-experience';

export function Journey(){
  const {language,t}=useLanguage();
  return <section className="shell time-journey" aria-labelledby="journey-title">
    <JourneyExperience chapters={journey.map(item=>language==='de'?germanJourney(item):item).map((entry,index)=>({id:entry.id,year:entry.year,label:entry.organization,content:<>
      <div className="chapter-topline"><span>{t('CHAPTER','KAPITEL')} {String(index+1).padStart(2,'0')}</span><span>{entry.category}</span></div>
      <p className="chapter-period">{entry.period}{entry.current&&<span className="chapter-current">{t('Current','Aktuell')}</span>}</p>
      <h3>{entry.title}</h3><p className="chapter-organization">{entry.organization}</p><p className="chapter-result"><span>{entry.id === 'atirao' ? t('What I contributed','Mein Beitrag') : t('What I learned','Was ich gelernt habe')}</span>{entry.outcome}</p><p className="chapter-description">{entry.description}</p>
    </>}))}/>
  </section>;
}
