import { marked } from 'marked';
import { site } from '#lib/data/site.ts';
import { getAllPostsForFeed } from '#lib/utils/posts.ts';

export const prerender = true;

function escapeXml(value: string): string {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');
}

function toCdata(html: string): string {
	return `<![CDATA[${html.replaceAll(']]>', ']]]]><![CDATA[>')}]]>`;
}

function absolutizeRootUrls(html: string, baseUrl: string): string {
	const normalizedBase = baseUrl.replace(/\/+$/, '');
	return html
		.replaceAll('src="/', `src="${normalizedBase}/`)
		.replaceAll("src='/", `src='${normalizedBase}/`);
}

export function GET() {
	const posts = getAllPostsForFeed();

	const itemsXml = posts
		.map((post) => {
			const postUrl = `${site.siteUrl}/logbook/${post.slug}`;
			const rawHtml = marked.parse(post.markdown, { async: false }) as string;
			const html = absolutizeRootUrls(rawHtml, site.siteUrl);

			return `
		<item>
			<title>${escapeXml(post.title)}</title>
			<link>${postUrl}</link>
			<guid isPermaLink="true">${postUrl}</guid>
			<pubDate>${new Date(post.date).toUTCString()}</pubDate>
			<description>${escapeXml(post.summary)}</description>
			<content:encoded>${toCdata(html)}</content:encoded>
		</item>`;
		})
		.join('');

	const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">
	<channel>
		<title>${escapeXml(site.authorName)} — Sci-Fi Saga &amp; Field Notes</title>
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