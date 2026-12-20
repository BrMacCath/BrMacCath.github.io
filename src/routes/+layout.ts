import { findPosts } from '$lib/functions/findPosts';

export const prerender = true;


export function load({ route }) {
    if(route.id) return { posts: findPosts(route.id) };
    return {}
}