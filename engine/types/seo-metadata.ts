/**
 * Metadata shape returned by engine SEO builders.
 * Intentionally not imported from `next` so monorepo workspaces do not
 * cross-reference duplicate Next.js type definitions at build time.
 */
export type SeoMetadata = {
  title?: string;
  description?: string | null;
  alternates?: {
    canonical?: string | null;
  };
};
