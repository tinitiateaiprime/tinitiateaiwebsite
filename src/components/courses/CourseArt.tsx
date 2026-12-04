import Image from 'next/image';
import { domainById, type Course } from '@/lib/courses';

/** Same local artwork used in the Academy, in a consistent editorial image frame. */
export function CourseArt({ course, large = false }: { course: Course; large?: boolean }) {
  const color = domainById(course.domain)?.color ?? '#2f54eb';
  return <div className={`relative isolate overflow-hidden bg-[#111e35] ${large ? 'aspect-[16/9] rounded-[20px]' : 'aspect-[16/9]'}`} style={{ backgroundImage: `radial-gradient(ellipse at 80% 12%, ${color}65, transparent 65%), linear-gradient(135deg,#111e35,#15132d)` }}>
    {course.image && <Image unoptimized src={course.image} alt="" width={640} height={360} className="absolute inset-0 size-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-105" />}
    {course.image && <div className="absolute inset-0 bg-gradient-to-r from-[#0b1428]/85 via-[#0b1428]/20 to-transparent" />}
    <div aria-hidden="true" className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:22px_22px]" />
    <div aria-hidden="true" className="absolute -right-10 -top-20 size-56 rounded-full border border-white/15" />
    <div aria-hidden="true" className="absolute -right-2 -top-12 size-44 rounded-full border border-white/15" />
    <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/25 bg-[#0b1428]/75 px-3 py-1.5 text-xs font-semibold text-white"><span className="size-2 rounded-full bg-emerald-400"/>Live training</div>
    <div className={`absolute bottom-4 left-4 grid place-items-center rounded-2xl bg-white shadow-lg ring-1 ring-white/40 ${large ? 'size-24 sm:size-28' : 'size-16 sm:size-20'}`}>
      <Image unoptimized src={`/masterclasses/assets/icons/tech/${course.logo}.svg`} alt="" width={72} height={72} className="size-[65%] object-contain" />
    </div>
    <div className="absolute bottom-4 right-4 rounded-full bg-[#0b1428]/80 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white">Academy track</div>
  </div>;
}
