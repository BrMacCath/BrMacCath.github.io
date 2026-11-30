import { findPosts } from '$lib/functions/findPosts';

export const prerender = true;


export function load({ route }) {
	return { posts: findPosts(route.id) };
}