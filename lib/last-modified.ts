import { execFileSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { ROUTE_LAST_MODIFIED } from '@/data/clusters';

/**
 * Route -> source file we consult for a real "last changed" date.
 * The content-data files are listed because many routes are driven by them.
 */
const SOURCE_FILES: Record<string, string[]> = {
  '/': ['app/page.tsx'],
  '/calculators': ['app/calculators/page.tsx', 'data/page-content.ts'],
  '/compare': ['app/compare/page.tsx', 'data/comparisons.ts', 'data/page-content.ts'],
  '/best': ['app/best/page.tsx', 'data/guides.ts', 'data/page-content.ts'],
  '/templates': ['app/templates/page.tsx', 'data/templates.ts', 'data/page-content.ts'],
  '/blog': ['app/blog/page.tsx', 'data/blog.ts'],
  '/about': ['app/about/page.tsx', 'data/page-content.ts'],
  '/affiliate-disclosure': ['app/affiliate-disclosure/page.tsx'],
  '/privacy-policy': ['app/privacy-policy/page.tsx'],
  '/terms': ['app/terms/page.tsx'],
  '/contact': ['app/contact/page.tsx'],
};

function sourcesFor(route: string): string[] {
  if (SOURCE_FILES[route]) return SOURCE_FILES[route];
  // Dynamic routes: content data file first, then template file.
  if (route.startsWith('/calculators/'))
    return [`app/calculators/${route.slice(13)}/page.tsx`, 'data/page-content.ts'];
  if (route.startsWith('/compare/')) return ['data/comparisons.ts', 'app/compare/[slug]/page.tsx'];
  if (route.startsWith('/best/')) return ['data/guides.ts', 'app/best/[slug]/page.tsx'];
  if (route.startsWith('/templates/')) return ['data/templates.ts', 'app/templates/[slug]/page.tsx'];
  if (route.startsWith('/blog/')) return ['data/blog.ts', 'app/blog/[slug]/page.tsx'];
  return [];
}

function gitLastCommitIso(file: string): string | null {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', file], {
      stdio: ['ignore', 'pipe', 'ignore'],
    })
      .toString()
      .trim();
    return out || null;
  } catch {
    return null;
  }
}

function mostRecent(files: string[]): string | null {
  const root = process.cwd();
  let best: string | null = null;
  for (const relative of files) {
    // Build-time only: resolve the repo-relative source file against cwd.
    // Marked turbopackIgnore so the tracer doesn't bundle the entire project.
    const full = join(/*turbopackIgnore: true*/ root, relative);
    if (!existsSync(full)) continue;
    const fromGit = gitLastCommitIso(full);
    const iso = fromGit || new Date(statSync(full).mtimeMs).toISOString();
    if (!best || iso > best) best = iso;
  }
  return best;
}

/**
 * Real last-modified date for a route: the latest git commit (or fs mtime
 * fallback) of the source files that back that route, so sitemap lastmod
 * doesn't change on every deploy and pages that weren't touched keep their
 * old date. Falls back to the editorial date in {@link ROUTE_LAST_MODIFIED}.
 */
export function getPageLastModified(route: string): string {
  const real = mostRecent(sourcesFor(route));
  return real || ROUTE_LAST_MODIFIED[route] || ROUTE_LAST_MODIFIED['/'];
}
