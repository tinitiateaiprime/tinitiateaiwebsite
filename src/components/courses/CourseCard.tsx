import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { domainById, type Course } from '@/lib/courses';
import { CourseArt } from './CourseArt';

export function CourseCard({ course, step }: { course: Course; step?: number }) {
  const href = `/courses/${encodeURIComponent(course.slug)}`;
  return <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[18px] border border-neutral-200 bg-surface transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_26px_55px_-32px_rgb(47_84_235/0.5)]">
    <Link href={href} tabIndex={-1} aria-hidden="true" className="relative block"><CourseArt course={course}/>{step !== undefined && <span className="absolute right-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#111e35]">Step {step}</span>}</Link>
    <div className="flex flex-1 flex-col p-5">
      <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-accent">{domainById(course.domain)?.label}</p>
      <h3 className="mt-2 text-xl font-semibold leading-tight tracking-[-0.025em] text-ink"><Link href={href} className="hover:text-accent">{course.title}</Link></h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-neutral-600">{course.shortDescription}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Learning focus">{course.focus.slice(0,2).map(t=><li key={t} className="rounded-full border border-neutral-200 bg-subtle px-2.5 py-1 text-[11px] font-medium text-neutral-700">{t}</li>)}</ul>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 pt-4">
        <Link href={href} className="inline-flex items-center gap-1 text-sm font-semibold text-accent">Explore course <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5"/></Link>
        <Link href={course.masterclassHref} className="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 hover:text-accent">Free preview <ArrowUpRight aria-hidden="true" className="size-3.5"/></Link>
      </div>
    </div>
  </article>;
}
