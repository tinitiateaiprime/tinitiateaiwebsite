import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, BookOpenCheck, BriefcaseBusiness, CheckCircle2, Crown, FileText, GraduationCap, Layers3, Plus, Rocket, Target, ClipboardList, LineChart } from 'lucide-react';
import { contact } from '@/lib/contactInfo';

export const metadata: Metadata = {
  title: 'Job-Ready Guarantee Tracks',
  description: 'Compare Spark, Prime and Apex pathway fees, GST, project work, R&D phases, stipend and trainee salary support, and completion proof.',
};

const plans = [
  { name: 'The Spark', short: 'Spark', icon: BookOpenCheck, tagline: 'Learn · Practice · Build', fee: '₹50,000', salary: 'No Salary/Stipend', trial: '2 Free Sessions', best: 'Beginners, career switchers, foundation', duration: ['3 Months Learning'], benefits: ['Python Full Stack with Gen AI basics', 'Java Full Stack with Gen AI basics', 'HTML, CSS, JavaScript fundamentals', 'Git & GitHub version control', 'SQL basics (MySQL/PostgreSQL)', 'Basic REST API concept', 'TinitiateAI Training Certificate'], tags: ['Beginner Friendly', 'Guided'] },
  { name: 'The Prime', short: 'Prime', icon: Rocket, tagline: 'Build · Earn · Experience', fee: '₹99,000', salary: 'Earn ₹10K/month during R&D', trial: '2 Sessions Free Trial', best: 'Knows basics, wants real projects', duration: ['3 Months Learning', '3 Months Paid R&D'], benefits: ['Everything in Spark, plus:', 'React.js / Node.js (MERN basics)', 'Advanced Gen AI integration (LangChain, OpenAI/Claude APIs)', 'Docker fundamentals', 'Postman & API testing', 'Agile/Scrum exposure', 'Cloud basics (AWS/Azure fundamentals)', 'TinitiateAI Training Certificate'], tags: ['Interview Ready', 'Earn Salary'] },
  { name: 'The Apex', short: 'Apex', icon: Crown, tagline: 'Work · Lead · Succeed', fee: '₹1,99,000', salary: '₹10K/month as Trainee Software Engineer', trial: '2 Sessions Free Trial', best: 'Serious learners, job readiness', duration: ['6 Months On-job Training', '3 Months R&D'], benefits: ['Everything in Prime, plus:', 'Microservices architecture', 'CI/CD pipelines (Jenkins/GitHub Actions)', 'Kubernetes & containerization', 'Advanced cloud deployment (AWS/Azure full stack)', 'System design fundamentals', 'Code review & production debugging practices', 'TinitiateAI Training Certificate'], tags: ['Job From Day 1', 'Career Security'] },
];
const stages = [
  { title: 'Starting out', plan: 'The Spark', detail: 'A beginner-friendly guided path for 3 months of learning and core full-stack foundations.', icon: GraduationCap },
  { title: 'Earning in R&D', plan: 'The Prime', detail: 'Learning plus paid R&D, with ₹10K/month during the R&D phase.', icon: Layers3 },
  { title: 'Work-experience path', plan: 'The Apex', detail: 'On-job training, R&D work, job readiness, and ₹10K/month as a Trainee Software Engineer.', icon: BriefcaseBusiness },
];
const included = [
  { title: 'Full Stack Tracks', detail: 'Python Full Stack with Gen AI and Java Full Stack with Gen AI foundations start in Spark and grow by tier.', icon: Target },
  { title: 'Modern Tooling', detail: 'Prime adds MERN basics, advanced Gen AI integration, Docker, API testing, Agile/Scrum, and cloud basics.', icon: ClipboardList },
  { title: 'R&D And Work Rhythm', detail: 'Prime includes paid R&D time; Apex adds 6 months on-job training and Trainee Software Engineer support.', icon: BadgeCheck },
  { title: 'Career Proof', detail: 'All plans include a TinitiateAI Training Certificate, with deeper production-readiness skills in higher tiers.', icon: LineChart },
];
const steps = [
  ['Tell us your goal', 'Share your background, target role, available time, and current skill level.'],
  ['Get a fit recommendation', 'The team explains whether The Spark, The Prime, or The Apex is the right pathway for your stage.'],
  ['Attend free sessions', 'Use the 2 free sessions included on all plans before you commit.'],
  ['Confirm fee and start', 'Batch timing, one-time pathway fee, GST, and plan scope are confirmed before enrollment.'],
];
const faqs = [
  ['Which pricing plan is best for beginners?', 'The Spark is built for beginners, career-switchers, and students who need a guided foundation before advanced project work.'],
  ['Does Prime include paid R&D time?', 'Yes. The Prime includes 3 months learning plus 3 months paid R&D, with ₹10K/month during the R&D phase.'],
  ['What makes Apex different?', 'The Apex adds 6 months on-job training, 3 months R&D, ₹10K/month as a Trainee Software Engineer, and advanced production-readiness skills.'],
  ['Are these prices final?', 'The pricing sheet lists one-time pathway fees as ₹50K, ₹99K, and ₹199K, each plus GST. Batch timing, payment schedule, and scope are confirmed before enrollment.'],
  ['Do all plans include free sessions?', 'Yes. All three plans include 2 free sessions before you commit.'],
  ['Which tracks are listed in the pricing sheet?', 'The Spark starts with Python Full Stack with Gen AI basics, Java Full Stack with Gen AI basics, HTML, CSS, JavaScript, Git, SQL, and REST API concepts. The Prime and The Apex add progressively deeper modern engineering skills.'],
];
const wrap = 'mx-auto max-w-7xl px-4 sm:px-6';
const heading = 'text-balance text-3xl font-semibold tracking-[-0.035em] text-ink sm:text-4xl';
const card = 'rounded-[18px] border border-neutral-200 bg-surface p-5 sm:p-6';
const primary = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#2f54eb] px-5 py-3 text-[15px] font-semibold text-white transition hover:bg-[#2443c8]';
const secondary = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-neutral-300 bg-surface px-5 py-3 text-[15px] font-semibold text-ink hover:border-accent hover:text-accent';
const callback = (topic: string) => '/request-callback?course=' + encodeURIComponent(topic);
const guidance = callback('Job-Ready Guarantee Tracks — Pricing Guidance');
const planLink = (name: string) => callback('Job-Ready Guarantee Tracks — ' + name);
const rows = [
  { label: 'Pathway Fee', values: plans.map(p => p.fee + ' + GST') },
  { label: 'Salary/Stipend', values: plans.map(p => p.salary) },
  { label: 'Free Trial', values: plans.map(p => p.trial) },
  { label: 'Best For', values: plans.map(p => p.best) },
  { label: 'Program Details', values: plans.map(p => p.duration.join(' + ')) },
  { label: 'Tags', values: plans.map(p => p.tags.join(' + ')) },
];

export default function Day1JobProgramsPage() {
  return <>
    <section className="border-b border-neutral-200 bg-subtle">
      <div className={`${wrap} grid items-center gap-8 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:py-16`}>
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-accent">Job-Ready Guarantee Tracks</p>
          <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-ink sm:text-5xl lg:text-[3.7rem]">Real work. Real salary. Real career.</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-neutral-600">Compare the pathway fee, project proof, R&D support, and trainee salary options before you choose your commitment.</p>
          <div className="mt-7 flex flex-wrap gap-3"><Link className={primary} href={guidance}>Get Plan Guidance <ArrowRight aria-hidden="true" className="size-4" /></Link><a className={secondary} href="#plans">Compare Plans</a></div>
        </div>
        <div className="relative min-h-[280px] overflow-hidden rounded-[22px] bg-night sm:min-h-[340px]">
          <Image src="/images/banners/personalized-training.jpg" alt="Mentor-led training and career guidance" fill sizes="(min-width: 1024px) 520px, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-7"><p className="text-sm font-semibold text-[#fff200]">Pricing clarity</p><ul className="mt-3 space-y-2 text-sm font-medium sm:text-base">{['Fee + GST clarity','R&D and salary support','Project proof outcome'].map(item => <li key={item} className="flex items-center gap-2"><CheckCircle2 aria-hidden="true" className="size-4 shrink-0 text-[#fff200]" />{item}</li>)}</ul></div>
        </div>
      </div>
    </section>
    <section className={`${wrap} py-10 sm:py-14`}>
      <h2 className={heading}>Match the pathway to your stage.</h2><p className="mt-3 text-neutral-600">Start with your current confidence, then compare the pathway that gives you the right structure and support.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">{stages.map(({ title, plan, detail, icon: Icon }) => <article key={title} className={card}><Icon aria-hidden="true" className="size-7 text-accent" /><h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3><p className="mt-1 text-sm font-semibold text-accent">Look at {plan}</p><p className="mt-2 text-[15px] leading-6 text-neutral-600">{detail}</p></article>)}</div>
    </section>
    <section id="plans" className="scroll-mt-28 border-y border-neutral-200 bg-subtle py-12 sm:py-16">
      <div className={wrap}>
        <h2 className={heading}>Pick the pathway that fits your career stage</h2><p className="mt-3 max-w-3xl text-neutral-600">A simple view of the pathway fee, included support, project outcome, and earning support for each plan.</p>
        <Link href="/pricing-policy" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline">Pricing policy <FileText aria-hidden="true" className="size-4" /></Link>
        <div className="mt-7 grid items-stretch gap-5 lg:grid-cols-3">
          {plans.map((p, i) => <article key={p.short} className={`flex min-w-0 flex-col overflow-hidden rounded-[20px] border bg-surface ${i === 1 ? 'border-accent ring-1 ring-accent' : 'border-neutral-200'}`}>
            <div className="bg-[#10234c] p-6 text-white"><div className="flex items-center justify-between gap-3"><p className="text-xs font-semibold uppercase tracking-widest text-white/80">TinitiateAI Pathway</p>{i === 1 && <span className="rounded-full bg-[#fff200] px-3 py-1 text-xs font-bold text-[#101010]">Popular</span>}</div><p.icon aria-hidden="true" className="mt-5 size-8 text-[#fff200]" /><h3 className="mt-3 text-3xl font-semibold">{p.name}</h3><p className="mt-2 text-sm text-white/85">{p.tagline}</p></div>
            <div className="flex flex-1 flex-col p-5 sm:p-6"><p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">One-time pathway fee</p><p className="mt-2 text-4xl font-semibold tracking-tight text-ink">{p.fee} <span className="text-sm font-medium text-neutral-600">+ GST</span></p>
              <div className="mt-5 rounded-xl bg-accent-soft p-4"><p className="text-xs font-semibold text-accent">Salary/Stipend</p><p className="mt-1 font-semibold text-ink">{p.salary}</p><p className="mt-3 text-xs font-semibold text-accent">Free Trial</p><p className="mt-1 font-semibold text-ink">{p.trial}</p></div>
              <div className="mt-5 border-t border-neutral-200 pt-4"><p className="text-sm font-semibold text-ink">Best for</p><p className="mt-1 text-sm text-neutral-600">{p.best}</p></div>
              <div className="mt-5 border-t border-neutral-200 pt-4"><p className="text-sm font-semibold text-ink">Program details</p><ul className="mt-3 space-y-2">{p.duration.map(v => <li key={v} className="flex gap-2 text-sm font-medium text-ink"><CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />{v}</li>)}</ul></div>
              <div className="mt-5 border-t border-neutral-200 pt-4"><p className="text-sm font-semibold text-ink">What you get</p><ul className="mt-3 space-y-2.5">{p.benefits.map(v => <li key={v} className="flex gap-2 text-sm leading-6 text-neutral-700"><CheckCircle2 aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />{v}</li>)}</ul></div>
              <div className="my-5 flex flex-wrap gap-2">{p.tags.map(v => <span key={v} className="rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-700">{v}</span>)}</div><Link href={planLink(p.name)} className={`${primary} mt-auto w-full`}>Discuss {p.short} <ArrowRight aria-hidden="true" className="size-4" /></Link>
            </div>
          </article>)}
        </div>
        <div className="mt-9 min-w-0 overflow-hidden rounded-[18px] border border-neutral-200 bg-surface"><div className="p-5 sm:p-6"><h3 className="text-2xl font-semibold text-ink">Compare plans</h3><p className="mt-1 text-sm text-neutral-600">The same pathway details in a quick-scan table.</p></div><div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Program comparison table"><table className="w-full min-w-[620px] table-fixed text-left text-sm"><thead className="bg-accent-soft text-ink"><tr><th scope="col" className="p-3 sm:p-4">Focus</th>{plans.map(p => <th key={p.short} scope="col" className="p-3 sm:p-4">{p.short}</th>)}</tr></thead><tbody>{rows.map(row => <tr key={row.label} className="border-t border-neutral-200"><th scope="row" className="p-3 align-top font-semibold text-ink sm:p-4">{row.label}</th>{row.values.map((v,i) => <td key={i} className="break-words p-3 align-top leading-6 text-neutral-700 sm:p-4">{v}</td>)}</tr>)}</tbody></table></div><p className="px-5 py-3 text-xs text-neutral-500 sm:hidden">Swipe across to compare every plan.</p></div>
        <p className="mt-4 text-sm leading-6 text-neutral-600">Batch timing, payment schedule, GST and plan scope are confirmed before enrollment. Salary and R&D details are listed as in the original program information; discuss applicable terms with the team.</p>
      </div>
    </section>
    <section className={`${wrap} py-12 sm:py-16`}>
      <h2 className={heading}>Decision system</h2><p className="mt-3 max-w-3xl text-neutral-600">Pricing is only one part of the decision. The team checks fit, confirms GST and scope, and helps you use the free sessions before you commit.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{included.map(({title,detail,icon:Icon}) => <article key={title} className={card}><Icon aria-hidden="true" className="size-7 text-accent"/><h3 className="mt-4 font-semibold text-ink">{title}</h3><p className="mt-2 text-sm leading-6 text-neutral-600">{detail}</p></article>)}</div>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{steps.map(([title, detail],i) => <li key={title} className={card}><span className="grid size-10 place-items-center rounded-full bg-accent-soft font-semibold text-accent">{i+1}</span><h3 className="mt-4 font-semibold text-ink">{title}</h3><p className="mt-2 text-sm leading-6 text-neutral-600">{detail}</p></li>)}</ol>
    </section>
    <section className="border-y border-neutral-200 bg-subtle py-12 sm:py-16"><div className={`${wrap} grid gap-10 lg:grid-cols-[0.85fr_1.15fr]`}><div><p className="text-sm font-semibold uppercase tracking-wider text-accent">Next step</p><h2 className={`${heading} mt-3`}>Choose with clarity before you enroll.</h2><p className="mt-4 leading-7 text-neutral-600">Share your background, target role, and weekly availability. The team will recommend Spark, Prime, or Apex, explain the fee plus GST, and help you start with the right commitment level.</p><div className="mt-6 flex flex-wrap gap-3"><Link href={guidance} className={primary}>Request Pricing Call <ArrowRight aria-hidden="true" className="size-4" /></Link><Link href="/paths" className={secondary}>View Training Paths</Link></div></div><div><h2 className={heading}>Questions before choosing a plan.</h2><p className="mt-3 text-neutral-600">Straight answers for pricing, upgrades, outcomes, and plan fit.</p><div className="mt-5 divide-y divide-neutral-200 border-y border-neutral-200">{faqs.map(([question,answer]) => <details key={question} className="group py-4"><summary className="flex cursor-pointer list-none items-start justify-between gap-3 font-semibold text-ink">{question}<Plus aria-hidden="true" className="size-5 shrink-0 text-accent transition group-open:rotate-45" /></summary><p className="mt-3 text-sm leading-7 text-neutral-600">{answer}</p></details>)}</div></div></div></section>
    <section className={`${wrap} py-10`}><h2 className="text-2xl font-semibold text-ink">Talk to the team</h2><div className="mt-5 grid gap-4 md:grid-cols-2"><div className={card}><p className="font-semibold text-ink">India</p><p className="mt-2 text-sm leading-6 text-neutral-600">{contact.offices[0].address}</p><div className="mt-4 flex flex-wrap gap-3"><a href={contact.phones[0].href} className={secondary}>{contact.phones[0].label}</a><a href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer" className={secondary}>WhatsApp India</a></div></div><div className={card}><p className="font-semibold text-ink">USA</p><p className="mt-2 text-sm leading-6 text-neutral-600">{contact.offices[1].address}</p><div className="mt-4 flex flex-wrap gap-3"><a href={contact.phones[1].href} className={secondary}>{contact.phones[1].label}</a><a href={contact.usWhatsapp.href} target="_blank" rel="noopener noreferrer" className={secondary}>WhatsApp USA</a></div></div></div></section>
  </>;
}
