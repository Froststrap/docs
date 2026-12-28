import { json } from '@sveltejs/kit';
import { getBlogFeed } from '../../../lib/content/blog.svelte';

export const prerender = true;

// Read by the Froststrap app's home page. Shipped builds depend on this path and shape, so only add fields.
export function GET() {
	return json({ version: 1, news: getBlogFeed() });
}
