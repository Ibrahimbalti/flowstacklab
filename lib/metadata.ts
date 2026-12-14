import type { Metadata } from 'next';

/**
 * Build per-page canonical + og:url + twitter so each route reports its OWN
 * absolute URL instead of inheriting the homepage from the root layout.
 * `path` is the site-relative route, always starting with `/`.
 */
export function pageMetadata(
  path: string,
  extra: Omit<Metadata, 'alternates'> & {
    alternates?: Omit<NonNullable<Metadata['alternates']>, 'canonical'>;
  }
): Metadata {
  const canonical = path;
  const og = extra.openGraph ?? {};
  const tw = extra.twitter ?? {};
  return {
    ...extra,
    alternates: {
      ...(extra.alternates ?? {}),
      canonical,
    },
    openGraph: {
      ...og,
      url: canonical,
      ...(extra.title && typeof extra.title === 'string' && !og.title ? { title: extra.title } : {}),
      ...(extra.description && !og.description ? { description: extra.description } : {}),
    },
    twitter: {
      ...tw,
      ...(extra.title && typeof extra.title === 'string' && !tw.title ? { title: extra.title } : {}),
      ...(extra.description && !tw.description ? { description: extra.description } : {}),
    },
  };
}
