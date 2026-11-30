// src/lib/posts.ts
type Meta = Record<string, any>;

const all = import.meta.glob('/src/routes/**/+page.svx', {
	query: '?metadata',
	import: 'metadata',
	eager: true
}) as Record<string, Meta>;

// '/src/routes/ind/foo/+page.svx' -> '/ind/foo'
const toHref = (path: string) =>
	path
		.replace('/src/routes', '')
		.replace('/+page.svx', '')
		.replace(/\/\([^/]+\)/g, '') // strip (route groups)
		|| '/';

export function findPosts(routeId: string) {
	const selfPath = `/src/routes${routeId === '/' ? '' : routeId}/+page.svx`;
	const keys = Object.keys(all[selfPath]?.PST ?? {});
	const hasOverlap = (pst?: Meta) => keys.some((k) => pst?.[k] != null);

	return Object.entries(all)
		.filter(([path]) => path !== selfPath)
		.map(([path, metadata]) => ({ href: toHref(path), ...metadata }))
		.filter((p) => hasOverlap(p.PST));
}