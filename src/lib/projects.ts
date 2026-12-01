import type { CollectionEntry } from 'astro:content';

type Project = CollectionEntry<'projects'>;

// Sort helper for "newest first", by ship date: projects.sort(newestFirst)
export const newestFirst = (a: Project, b: Project) => b.data.shipped.getTime() - a.data.shipped.getTime();

// Newest first, with one chosen project (by slug) moved to the top. An empty or unknown slug
// leaves the list newest first.
export const pinnedFirst = (projects: Project[], slug: string) => {
  const sorted = [...projects].sort(newestFirst);
  const pinned = sorted.find((project) => project.id === slug);
  return pinned ? [pinned, ...sorted.filter((project) => project !== pinned)] : sorted;
};

// The same view-transition name on a project's cover in its card and in its case study hero
// lets the browser carry the image across when the page changes (see @view-transition in global.css).
export const coverTransition = (id: string) => `view-transition-name: project-cover-${id}`;

// The project tags, with the label shown on filter buttons and the word used in sentences.
export const projectTags = [
  { tag: 'ai', label: 'AI', noun: 'AI' },
  { tag: 'backend', label: 'Backend', noun: 'backend' },
  { tag: 'client', label: 'Client work', noun: 'client' },
] as const;
