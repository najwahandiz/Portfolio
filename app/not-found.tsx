'use client';
import Link from 'next/link';
import { useLanguage } from '@/components/language';
export default function NotFound(){const {t}=useLanguage();return <main id="main" className="shell not-found"><p className="eyebrow">404 / {t('A LITTLE OFF TRACK','SEITE NICHT GEFUNDEN')}</p><h1>{t('Let’s find','Zurück')}<br/><em>{t('your way back.','zum Anfang.')}</em></h1><Link className="button primary" href="/">{t('Back to portfolio','Zum Portfolio')} ↗</Link></main>}
