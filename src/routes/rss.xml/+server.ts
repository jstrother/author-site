import { site } from '#lib/data/site.ts';
import { getAllPosts } from '#lib/utils/posts.ts';

export const prerender = true;

function escapeXml(value: string): string {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');
}

export function GET() {
	const posts = getAllPosts();

	const itemsXml = posts
		.map(
			(post) => `
		<item>
			<title>${escapeXml(post.title)}</title>
			<link>${site.siteUrl}/blog/${post.slug}</link>
			<guid isPermaLink="true">${site.siteUrl}/blog/${post.slug}</guid>
			<pubDate>${new Date(post.date).toUTCString()}</pubDate>
			<description>${escapeXml(post.summary)}</description>
		</item>`
		)
		.join('');

	const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
	<channel>
		<title>${site.authorName} — Sci-Fi Saga &amp; Field Notes</title>
		<link>${site.siteUrl}</link>
		<description>${escapeXml(site.siteDescription)}</description>
		<language>en-us</language>
		<atom:link href="${site.siteUrl}/rss.xml" rel="self" type="application/rss+xml" />
		${itemsXml}
	</channel>
</rss>`;

	return new Response(xml.trim(), {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8'
		}
	});
}