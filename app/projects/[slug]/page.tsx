import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';
import { CaseStudy } from '@/components/case-study';

export const dynamicParams=false;
export function generateStaticParams(){return projects.map(({slug})=>({slug}));}
type Props={params:Promise<{slug:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const p=projects.find(p=>p.slug===slug);return p?{title:p.title,description:p.description,alternates:{canonical:`/projects/${p.slug}`},openGraph:{title:`${p.title} — Najwa Handiz`,description:p.description,images:[{url:p.cover,alt:p.caption}]},twitter:{card:'summary_large_image',title:`${p.title} — Najwa Handiz`,description:p.description,images:[p.cover]}}:{};}
export default async function Page({params}:Props){const {slug}=await params;if(!projects.some(p=>p.slug===slug))notFound();return <CaseStudy slug={slug}/>;}
