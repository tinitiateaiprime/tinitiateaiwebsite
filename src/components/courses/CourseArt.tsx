import Image from 'next/image';
import { type Course } from '@/lib/courses';

/** Each complete, course-specific banner includes its own visual identity and badges. */
export function CourseArt({ course, large = false }: { course: Course; large?: boolean }) {
  return <div className={`relative isolate overflow-hidden bg-[#111e35] ${large ? 'aspect-[16/9] rounded-[20px]' : 'aspect-[16/9]'}`} data-course-art={course.slug}>
    {course.image ? <Image unoptimized src={course.image} alt={`${course.title} course artwork`} width={960} height={540} sizes={large ? '(min-width:1024px) 48vw, 100vw' : '(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw'} className="absolute inset-0 size-full object-contain transition-transform duration-500 motion-reduce:transition-none group-hover:scale-[1.015]" /> : <div className="absolute inset-0 grid place-items-center p-6 text-center text-xl font-semibold text-white">{course.title}</div>}
  </div>;
}
