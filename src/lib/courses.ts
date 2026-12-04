import records from '@/data/courses.json';
import domainRecords from '@/data/academy-live-domains.json';
import legacy from '@/data/legacy-course-slugs.json';
export type DomainId = 'foundational' | 'ai' | 'data' | 'governance' | 'full-stack' | 'vibe-coding';
export type Course = {
  slug: string; title: string; shortDescription: string; description: string; level: string;
  duration: string; image?: string; featured: boolean; topics?: {title: string; topics: string[]}[];
  domain: DomainId; logo: string; masterclassHref: string; focus: string[];
  lessons: { title: string; href: string }[];
};
export const domains = domainRecords as { id: DomainId; label: string; color: string; description: string; logo: string }[];
export const courses = records as Course[];
export const courseBySlug = (slug: string) => courses.find(c => c.slug.toLowerCase() === slug.toLowerCase());
export const domainById = (id: string) => domains.find(d => d.id === id);
const aliases: Record<string, string> = {
  python: 'Python', 'postgresql-course': 'sql-language-course', 'sql': 'sql-language-course',
  'apache-spark-beginner-course': 'pyspark', 'pyspark-course': 'pyspark', 'snowflake-course': 'snowflake-data-engineering',
  'fastapi-beginner-course': 'python-fastapi', 'react-web-development': 'nodejs-react-nextjs', 'react-beginner-course': 'nodejs-react-nextjs',
  'nextjs-course': 'nodejs-react-nextjs', 'nextjs-web-development': 'nodejs-react-nextjs', 'nodejs-beginner-course': 'nodejs-react-nextjs',
  'dotnet-beginner-course': 'dotnet-csharp', 'data-structures-beginner-course': 'data-structures',
};
// Removed courses are no longer listed or presented as equivalent products. Preserve old links via a catalogue redirect.
export function legacyCourseDestination(slug: string): string | undefined {
  const key = slug.toLowerCase();
  if (aliases[key] && courseBySlug(aliases[key])) return `/courses/${encodeURIComponent(aliases[key])}`;
  return legacy.some(c => c.toLowerCase() === key) ? '/courses' : undefined;
}
export const categoryAliases: Record<string, DomainId> = { programming: 'foundational', 'data-bi': 'foundational', web: 'full-stack', 'ai-foundations': 'ai' };
