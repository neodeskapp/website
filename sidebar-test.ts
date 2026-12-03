// Clicks through the docs' sidebar in a headless browser and checks that the list stays
// where it is from page to page: the clicked entry is at the height it was clicked at
// from the first frame on, and the list is never drawn in one place and moved to
// another.   node sidebar-test.ts
//
// Like search-test.ts it reads the built site in dist/ (DIST_DIR for another folder) for
// the address it was built for (SITE_URL and DOCS_URL, as for the build), and answers
// every request from those files, so nothing goes to the network. It needs Playwright
// with Chromium: PLAYWRIGHT_MODULE, or the playwright package installed next to this file.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import config from './site.config.ts';
import { makeUrls } from './src/urls.ts';

const root = path.dirname(fileURLToPath(import.meta.url));
const DIST = process.env.DIST_DIR ? path.resolve(process.env.DIST_DIR) : path.join(root, 'dist');
const SITE_URL = (process.env.SITE_URL || config.url).replace(/\/$/, '');
const DOCS_URL = process.env.DOCS_URL || (SITE_URL === config.url ? config.docsUrl : `${SITE_URL}/docs`);
const urls = makeUrls(SITE_URL, DOCS_URL);

const TYPES: Record<string, string> = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.gz': 'application/gzip', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2' };

/* eslint-disable @typescript-eslint/no-explicit-any */
type Page = any;
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright') as { chromium: { launch(): Promise<any> } };

/** What one frame showed: how far the list is scrolled, and where the current entry is on the screen */
interface Frame {
	scroll: number;
	top: number;
	bottom: number;
	/** The part of the list that is on the screen */
	from: number;
	to: number;
}

// Runs in every page before its own scripts: notes the sidebar on each frame the browser draws
const WATCH = `(() => {
	window.__frames = [];
	const tick = () => {
		const side = document.getElementById('sidebar');
		const here = side && side.querySelector('a[aria-current="page"]');
		if (here && side.getBoundingClientRect().height) {
			const box = side.getBoundingClientRect(), at = here.getBoundingClientRect();
			window.__frames.push({ scroll: Math.round(side.scrollTop), top: Math.round(at.top), bottom: Math.round(at.bottom), from: Math.round(Math.max(box.top, 0)), to: Math.round(Math.min(box.bottom, innerHeight)) });
		}
		requestAnimationFrame(tick);
	};
	requestAnimationFrame(tick);
})();`;

const browser = await chromium.launch();
async function open(address: string, width = 1400): Promise<{ context: any; page: Page }> {
	const context = await browser.newContext({ viewport: { width, height: 800 } });
	const page = await context.newPage();
	await page.addInitScript(WATCH);
	await page.route('**/*', async (route: any) => {
		const file = urls.fileOfUrl(route.request().url());
		const full = file && path.join(DIST, file);
		if (full && fs.existsSync(full) && fs.statSync(full).isFile()) await route.fulfill({ path: full, contentType: TYPES[path.extname(full)] ?? 'application/octet-stream' });
		else if (file) await route.fulfill({ status: 404, body: 'not found' });
		else await route.abort();
	});
	await page.goto(urls.url(address));
	await page.waitForTimeout(300);
	return { context, page };
}

let failed = 0;
const report = (ok: boolean, what: string, detail = '') => {
	if (!ok) failed++;
	console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}${ok || !detail ? '' : `\n     ${detail}`}`);
};

const entry = (address: string) => `#sidebar a[href="${urls.url(address)}"]`;
/** The frames of the page that is open, each place the list was drawn in once */
async function frames(page: Page): Promise<Frame[]> {
	await page.waitForTimeout(400);
	const all: Frame[] = await page.evaluate(() => (window as any).__frames);
	return all.filter((f, i) => i === 0 || JSON.stringify(f) !== JSON.stringify(all[i - 1]));
}
/** Scrolls the list so the entry is in view, clicks it and says where on the screen it was */
async function click(page: Page, address: string, block = 'center'): Promise<number> {
	const link = page.locator(entry(address));
	await link.evaluate((a: HTMLElement, where: string) => a.scrollIntoView({ block: where as ScrollLogicalPosition, behavior: 'instant' }), block);
	const y = Math.round(await link.evaluate((a: HTMLElement) => a.getBoundingClientRect().top));
	await Promise.all([page.waitForNavigation(), link.click()]);
	return y;
}
const inView = (f: Frame) => f.top >= f.from && f.bottom <= f.to;
const show = (seen: Frame[]) => seen.map((f) => `list scrolled ${f.scroll}, entry at ${f.top}`).join(' -> ');

// A click on an entry: the next page shows the entry where it was clicked, from the first frame
{
	const { context, page } = await open('/docs/');
	for (const address of ['/docs/getting-started/docker/', '/docs/console/help-requests/', '/docs/people/two-factor/', '/docs/development/architecture/', '/docs/people/your-account/']) {
		const y = await click(page, address);
		const seen = await frames(page);
		report(seen.length === 1 && seen[0].top === y, `${address}: the clicked entry stays at its height`, `clicked at ${y}; ${show(seen)}`);
	}

	// The command reference shows its pages only while one of them is open, so the list
	// gets shorter above an entry further down
	await page.goto(urls.url('/docs/command-line/reference/devices/'));
	await page.waitForTimeout(300);
	const y = await click(page, '/docs/operations/backup/');
	const seen = await frames(page);
	report(seen.length === 1 && seen[0].top === y, 'an entry under a group that closes stays at its height', `clicked at ${y}; ${show(seen)}`);

	// A link in the article: the list keeps its position when the page's entry is in view
	const before = await page.evaluate(() => Math.round(document.getElementById('sidebar')!.scrollTop));
	await Promise.all([page.waitForNavigation(), page.click('.pager a[rel="next"], .pager a:last-child')]);
	const next = await frames(page);
	report(next.length === 1 && next[0].scroll === before && inView(next[0]), 'a link in the article leaves the list where it is', `list was scrolled ${before}; ${show(next)}`);
	await context.close();
}

// With the page scrolled down the header is out of view; on the next page it is back and
// takes the top of the list's place, so an entry clicked there moves just into view
{
	const { context, page } = await open('/docs/operations/configuration/');
	await page.evaluate(() => window.scrollTo({ top: 1200, behavior: 'instant' }));
	const y = await click(page, '/docs/people/two-factor/', 'start');
	const seen = await frames(page);
	report(seen.length === 1 && inView(seen[0]) && seen[0].top - y < 120, 'an entry clicked where the header comes back moves just into view', `clicked at ${y}; ${show(seen)}`);
	await context.close();
}

// A page opened from outside: its entry is in view at once
{
	const { context, page } = await open('/docs/development/architecture/');
	const seen = await frames(page);
	report(seen.length === 1 && inView(seen[0]) && seen[0].scroll > 0, 'a page opened from outside shows its entry at once', show(seen));
	await context.close();
}

// On a phone the list is a panel: it opens on the next page where the entry was tapped
{
	const { context, page } = await open('/docs/', 390);
	await page.click('.menu-button');
	const y = await click(page, '/docs/people/two-factor/');
	await page.waitForTimeout(300);
	await page.click('.menu-button');
	const seen = await frames(page);
	report(seen.length === 1 && inView(seen[0]) && Math.abs(seen[0].top - y) < 4, 'the panel on a phone opens where the entry was tapped', `tapped at ${y}; ${show(seen)}`);
	await context.close();
}

await browser.close();
if (failed) {
	console.error(`${failed} check${failed === 1 ? '' : 's'} failed`);
	process.exit(1);
}
console.log('The sidebar stays in place.');
