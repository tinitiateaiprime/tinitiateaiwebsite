'use client';
import { useState } from 'react';
import { Search, X } from 'lucide-react';
import type { Course } from '@/lib/courses';
import { CourseCard } from '@/components/courses/CourseCard';
export function CourseSearch({courses,initialQuery=''}:{courses:Course[];initialQuery?:string}){
  const [search,setSearch]=useState(initialQuery);const q=search.trim().toLowerCase();
  const visible=courses.filter(c=>!q||[c.title,c.shortDescription,...c.focus].join(' ').toLowerCase().includes(q));
  return <div><div className="mb-6 flex flex-wrap items-center justify-between gap-3"><p aria-live="polite" className="text-sm font-medium text-neutral-600">{visible.length} of {courses.length} courses</p><label className="relative w-full max-w-sm"><span className="sr-only">Search courses in this domain</span><Search aria-hidden="true" className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-neutral-500"/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search this domain…" className="h-12 w-full rounded-full border border-neutral-300 bg-surface pl-11 pr-10 text-sm text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"/>{search&&<button type="button" aria-label="Clear search" onClick={()=>setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-neutral-500"><X aria-hidden="true" className="size-4"/></button>}</label></div><ul data-course-grid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{visible.map(c=><li key={c.slug}><CourseCard course={c}/></li>)}</ul>{!visible.length&&<div className="rounded-2xl border border-neutral-200 bg-surface p-8 text-center"><p className="font-semibold text-ink">No courses match this search.</p><button type="button" onClick={()=>setSearch('')} className="mt-3 font-semibold text-accent">Show all courses in this domain</button></div>}</div>;
}
