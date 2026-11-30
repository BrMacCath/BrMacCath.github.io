export const prerender = true;


const selfMeta = import.meta.glob('./+page.svx', {
	query: '?metadata',
	import: 'metadata',
	eager: true
});
const self2 = Object.values(selfMeta)[0] ?? {};
const PSTKeys = Object.keys(self2.PST ?? {}); // e.g. ['case', 'foo', 'bar']
const SELF_PATH = './+page.svx';
const hasOverlap = (pst) => PSTKeys.some((key) => pst?.[key] != null);

const posts = import.meta.glob('./**/+page.svx', {
	query: '?metadata',
	import: 'metadata',
	eager: true
});

export function load() {
	return {
		posts: Object.entries(posts)
        .filter(([path]) => path !== SELF_PATH)
        .map(([path, metadata]) => ({
			slug: path.split('/')[1],
			...metadata
		})).filter((p) => hasOverlap(p.PST))

	};
}