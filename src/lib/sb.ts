import { useStoryblokApi  } from '@storyblok/astro'

// Normalize display copy, including nested rich text, without changing asset or link targets.
export function normalizeDashes<T>(content: T): T {
  if (!content || typeof content !== 'object') return content
  const copy = structuredClone(content)
  function visit(node: Record<string, unknown>) {
    for (const [key, value] of Object.entries(node)) {
      if (typeof value === 'string' && !['filename', 'url', 'cached_url', 'href', 'src', 'slug', '_editable'].includes(key)) {
        node[key] = value.replace(/[\u2013\u2014]/g, '-')
      } else if (value && typeof value === 'object') {
        visit(value as Record<string, unknown>)
      }
    }
  }
  visit(copy as Record<string, unknown>)
  return copy
}

export const preview = import.meta.env.DEV || import.meta.env.STORYBLOK_IS_PREVIEW === 'true'

export async function fetchStory(slug: string) {
  const api = useStoryblokApi()
  const { data } = await api.get(`cdn/stories/${slug}`, {
    version: preview ? 'draft' : 'published',
    resolve_links: 'url',
  })
  return { ...data.story, content: normalizeDashes(data.story.content) }
}

export async function fetchAllLinks() {
  const api = useStoryblokApi()
  const { data } = await api.get('cdn/links', { version: 'published' })
  return data.links as Record<string, { slug: string; is_folder: boolean; is_startpage: boolean }>
}
