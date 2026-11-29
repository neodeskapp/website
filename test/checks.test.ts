// Tests of the build's old-name check: links to the pages about the old project may
// name it, nothing else around them may.   npm test
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { oldNamePageLinks } from '../src/checks.ts';

/** The text with the allowed links blanked out, as the check reads it. */
function left(text: string) {
	let out = text;
	for (const [start, end] of oldNamePageLinks(text)) out = out.slice(0, start) + ' '.repeat(end - start) + out.slice(end);
	return out;
}

test('a sidebar or pager link to the BetterDesk comparison may name it', () => {
	const html = '<li><a href="https://neode.sk/docs/compare/betterdesk/">NeoDesk and BetterDesk compared</a></li>'
		+ '<a class="pager" href="https://neode.sk/docs/de/compare/betterdesk/"><img src="/img/compare/betterdesk.webp" alt=""><span>NeoDesk und BetterDesk im Vergleich</span></a>';
	assert.doesNotMatch(left(html), /betterdesk/i);
});

test('Markdown links, sitemap entries and link previews to it may name it', () => {
	const text = '- [NeoDesk and BetterDesk compared](https://neode.sk/docs/compare/betterdesk.md)\n'
		+ '<loc>https://docs.neode.sk/compare/betterdesk/</loc>\n'
		+ '<img src="/og/docs/compare/betterdesk.png" alt="The link preview of NeoDesk and BetterDesk compared">';
	assert.doesNotMatch(left(text), /betterdesk/i);
});

test('its section in a collected llms file may name it, the next section may not', () => {
	const text = '# Ports\n\nSource: https://neode.sk/docs/operations/ports/\n\nText.\n\n---\n\n'
		+ '# NeoDesk and BetterDesk compared\n\nSource: https://neode.sk/docs/compare/betterdesk/\n\nBetterDesk is by UNITRONIX.\n\n---\n\n'
		+ '# Updating\n\nSource: https://neode.sk/docs/operations/updating/\n\nMoved from BetterDesk.\n';
	const rest = left(text);
	assert.equal(rest.match(/betterdesk|unitronix/gi)?.length, 1);
	assert.match(rest, /Moved from BetterDesk/);
});

test('a mention next to the link, or a link to another page, still counts', () => {
	const html = '<p>Unlike BetterDesk, <a href="https://neode.sk/docs/compare/betterdesk/">see here</a>.</p>'
		+ '<a href="https://neode.sk/docs/compare/teamviewer/">BetterDesk and TeamViewer</a>';
	assert.equal(left(html).match(/betterdesk/gi)?.length, 2);
});
