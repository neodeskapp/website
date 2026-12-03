// The header: the star count on the GitHub button and the entry a page is under.
import test from 'node:test';
import assert from 'node:assert/strict';
import config from '../site.config.ts';
import { siteHeader, starCount, currentEntry } from '../src/chrome.ts';
import { LOCALES, STRINGS, type Strings } from '../src/i18n.ts';

const header = (code: string, over: { stars?: number; path?: string } = {}) => {
	const locale = LOCALES.find((l) => l.code === code)!;
	return siteHeader({
		config: { ...config, stars: over.stars },
		t: { ...STRINGS.en, ...STRINGS[code] } as Strings,
		locale,
		home: '/',
		docs: '/docs/',
		brand: '/brand/',
		download: '/download/',
		pricing: '/pricing/',
		pages: Object.fromEntries(['support', 'security', 'releases', 'imprint', 'privacy'].map((slug) => [slug, { href: `/${slug}/`, title: slug }])) as never,
		languages: [],
		path: over.path
	});
};
/** The row of entries on wide screens, without the menu's copy of them */
const row = (html: string) => html.slice(html.indexOf('<nav class="top-nav"'), html.indexOf('</nav>'));
/** What a screen reader says for the GitHub button */
const githubName = (html: string) =>
	/<a class="top-github"[^>]*>(.*?)<\/a>/
		.exec(row(html))![1]
		.replace(/<svg.*?<\/svg>/g, '')
		.replace(/<[^>]+>/g, '');

test('the star count is the number below a thousand and thousands with one decimal above', () => {
	assert.equal(starCount(0, 'en'), '0');
	assert.equal(starCount(9, 'en'), '9');
	assert.equal(starCount(999, 'en'), '999');
	assert.equal(starCount(1000, 'en'), '1k');
	assert.equal(starCount(1234, 'en'), '1.2k');
	assert.equal(starCount(1999, 'en'), '1.9k');
	assert.equal(starCount(9999, 'en'), '9.9k');
	assert.equal(starCount(10000, 'en'), '10k');
	assert.equal(starCount(12890, 'en'), '12k');
});

test('German writes the decimal with a comma', () => {
	assert.equal(starCount(1234, 'de'), '1,2k');
	assert.equal(starCount(2000, 'de'), '2k');
});

test('the GitHub button shows the stars and names them for screen readers', () => {
	assert.equal(githubName(header('en', { stars: 1234 })), 'GitHub1.2k stars');
	assert.equal(githubName(header('en', { stars: 1 })), 'GitHub1 star');
	assert.equal(githubName(header('de', { stars: 9 })), 'GitHub9 Sterne');
});

test('without a count the GitHub button is the name alone', () => {
	const html = header('en');
	assert.equal(githubName(html), 'GitHub');
	assert.match(row(html), /<span class="top-stars" hidden /);
});

test('the GitHub button carries the words and locale for the current count', () => {
	const stars = (html: string) => /<span class="top-stars"[^>]*>/.exec(row(html))![0];
	assert.equal(stars(header('en', { stars: 9 })), '<span class="top-stars" data-star="star" data-stars="stars" data-format="en-GB">');
	assert.match(stars(header('de', { stars: 9 })), /data-star="Stern" data-stars="Sterne" data-format="de-DE"/);
	assert.match(row(header('en', { stars: 9 })), /<span class="top-stars-count">9<\/span>/);
});

test('a page is under the most specific entry', () => {
	assert.equal(currentEntry('/docs/'), 'docs');
	assert.equal(currentEntry('/docs/console/devices/'), 'docs');
	assert.equal(currentEntry('/docs/compare/'), 'compare');
	assert.equal(currentEntry('/docs/compare/teamviewer/'), 'compare');
	assert.equal(currentEntry('/docs/use-cases/'), 'useCases');
	assert.equal(currentEntry('/download/'), 'download');
	assert.equal(currentEntry('/support/'), 'support');
	assert.equal(currentEntry('/'), undefined);
	assert.equal(currentEntry('/brand/'), undefined);
	assert.equal(currentEntry(undefined), undefined);
});

test('the header marks one entry, the one the page is under', () => {
	const marked = (html: string) => [...row(html).matchAll(/<a href="([^"]+)" aria-current="page">/g)].map((m) => m[1]);
	assert.deepEqual(marked(header('en', { path: '/docs/compare/anydesk/' })), ['/docs/compare/']);
	assert.deepEqual(marked(header('en', { path: '/docs/getting-started/' })), ['/docs/']);
	assert.deepEqual(marked(header('en', { path: '/download/' })), ['/download/']);
	assert.deepEqual(marked(header('en', { path: '/' })), []);
});
