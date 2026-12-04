import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight, Blocks, BrainCircuit, Database, ShieldCheck, Code2, Sparkles } from 'lucide-react';
import { domains, courses, type DomainId } from '@/lib/courses';

const visuals = {
  foundational: { icon: Blocks, logos: ['python','postgresql','vscode'], colors: ['#0e2945','#0369a1'], label: 'ENGINEERING BASICS' },
  ai: { icon: BrainCircuit, logos: ['langgraph','openai','google-gemini-icon'], colors: ['#211540','#7c3aed'], label: 'INTELLIGENT SYSTEMS' },
  data: { icon: Database, logos: ['spark','databricks','snowflake'], colors: ['#0c2944','#0369a1'], label: 'DATA PLATFORMS' },
  governance: { icon: ShieldCheck, logos: ['apache','databricks','azure'], colors: ['#07382f','#047857'], label: 'TRUST & CONTROL' },
  'full-stack': { icon: Code2, logos: ['react','nodejs','java'], colors: ['#42192b','#be123c'], label: 'APPLICATION ENGINEERING' },
  'vibe-coding': { icon: Sparkles, logos: ['cursor','vscode','openai'], colors: ['#342044','#a21caf'], label: 'AI-ASSISTED BUILDING' },
} as const;

export function DomainArtwork({ id, hero = false }: { id: DomainId; hero?: boolean }) {
  const v = visuals[id]; const Icon = v.icon;
  return <div aria-hidden="true" className={`relative isolate overflow-hidden text-white ${hero ? 'min-h-[240px] rounded-[24px] sm:min-h-[290px]' : 'h-44 sm:h-48'}`} style={{background: `linear-gradient(125deg,${v.colors[0]} 12%,${v.colors[1]} 100%)`}}>
    <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:20px_20px]" />
    <div className="absolute -right-14 -top-24 size-72 rounded-full border border-white/20" />
    <div className="absolute -right-4 -top-12 size-52 rounded-full border border-white/15" />
    <div className="absolute left-5 top-5 flex items-center gap-2 text-[10px] font-bold tracking-[0.14em] text-white/90"><Icon className="size-5"/>{v.label}</div>
    <div className="absolute inset-x-4 bottom-6 flex items-center justify-center gap-3 sm:gap-4">
      {v.logos.map((logo,i)=><div key={logo} className={`grid place-items-center rounded-2xl bg-white shadow-[0_12px_32px_-8px_#0008] ring-1 ring-white/50 transition-transform duration-300 motion-reduce:transition-none ${i===1?'size-[72px] -translate-y-3 group-hover:-translate-y-5 sm:size-[86px]':'size-[52px] group-hover:-translate-y-1 sm:size-[64px]'}`} style={{transformOrigin:'center'}}><Image unoptimized src={`/masterclasses/assets/icons/tech/${logo}.svg`} alt="" width={56} height={56} className="size-[64%] object-contain"/></div>)}
    </div>
  </div>;
}

export function DomainCards({query = ''}:{query?:string}) {
  const q=query.trim().toLowerCase();
  const domainText=(d:typeof domains[number])=>`${d.label} ${d.id==='ai'?'Artificial Intelligence':''} ${d.description}`.toLowerCase();
  const matching=domains.map(d=>({d, tracks:courses.filter(c=>c.domain===d.id), matches:courses.filter(c=>c.domain===d.id&&[c.title,c.shortDescription,...c.focus,domainText(d)].join(' ').toLowerCase().includes(q))})).filter(({d,matches})=>!q||matches.length||domainText(d).includes(q));
  return <div>
    {q&&<p className="mb-4 text-sm text-neutral-600" aria-live="polite">{matching.length} matching domains for “{query}” · <Link href="/courses" className="font-semibold text-accent">Clear search</Link></p>}
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" data-domain-grid>
      {matching.map(({d,tracks,matches})=>{const soon=d.id==='vibe-coding';const href=`/courses/domain/${d.id}${q&&!domainText(d).includes(q)?`?q=${encodeURIComponent(query)}`:''}`;return <Link key={d.id} href={href} data-domain-card={d.id} className="group flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-neutral-200 bg-surface transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_28px_55px_-32px_rgb(47_84_235/0.5)] motion-reduce:transform-none">
        <DomainArtwork id={d.id}/><div className="flex flex-1 flex-col p-5 sm:p-6"><div className="flex items-center justify-between gap-2"><span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent">{soon?'Coming soon':`${tracks.length} course tracks`}</span><ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-neutral-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent"/></div><h3 className="mt-4 text-2xl font-semibold tracking-[-0.035em] text-ink">{d.id==='ai'?'Artificial Intelligence':d.label}</h3><p className="mt-2 flex-1 text-[15px] leading-7 text-neutral-600">{d.description}</p>{q&&matches.length>0&&<p className="mt-3 text-sm font-medium text-accent">{matches.length} matching tracks</p>}<div className="mt-5 flex items-center justify-between gap-2 border-t border-neutral-200 pt-4 text-sm font-semibold text-accent">{soon?'Explore upcoming domain':'Explore domain'}<ArrowRight aria-hidden="true" className="size-4"/></div></div></Link>})}
    </div>
    {!matching.length&&<div className="rounded-2xl border border-neutral-200 bg-surface p-8 text-center"><p className="font-semibold text-ink">No matching domains.</p><Link href="/courses" className="mt-3 inline-block text-accent">Browse all domains</Link></div>}
  </div>;
}
