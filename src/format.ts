// How the site writes dates, numbers and sizes, in one place, so every page, the
// download page and the release card read the same (lead's formats standard,
// section 10). The locale is the page language's Formats locale from src/i18n.ts:
// en-GB for English, de-DE for German. Dates are in UTC everywhere, so a build on
// any machine writes the same day.
//
// formatProblems() is the build's check of docs prose against the Formats rules in
// README.md: no binary units (KiB, MiB, GiB), no "KB", no 12-hour clock, no
// month-first dates.

import { localeOf } from './i18n.ts';

/** The Formats locale of a page language: 'en' gives en-GB, 'de' gives de-DE. */
const formatsOf = (code: string) => localeOf(code).formats;

/** An instant with its zone (RFC 3339) or a date alone (YYYY-MM-DD, read as UTC). */
const ZONED = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2}))?$/i;

/**
 * A date as people read it in prose: "2 December 2026" in English, "2. Dezember 2026"
 * in German, the day in UTC. A string must carry its zone or be a date alone, because
 * a time without one would be read in the build machine's zone.
 */
export function formatDate(value: string | Date, code: string) {
	if (typeof value === 'string' && !ZONED.test(value.trim())) throw new Error(`formatDate: "${value}" is no date with a zone`);
	const date = typeof value === 'string' ? new Date(value.trim()) : value;
	if (Number.isNaN(date.getTime())) throw new Error(`formatDate: "${String(value)}" is no date`);
	return new Intl.DateTimeFormat(formatsOf(code), { dateStyle: 'long', timeZone: 'UTC' }).format(date);
}

/**
 * The day of an instant as YYYY-MM-DD in UTC, the same day formatDate names. For machine
 * text such as the "Last updated" line of a page's Markdown copy and structured data.
 */
export function dayKey(value: string | Date) {
	const date = typeof value === 'string' ? new Date(value.trim()) : value;
	if ((typeof value === 'string' && !ZONED.test(value.trim())) || Number.isNaN(date.getTime())) throw new Error(`dayKey: "${String(value)}" is no date with a zone`);
	return date.toISOString().slice(0, 10);
}

/** A number in the page's locale: "1,234.5" in English, "1.234,5" in German. */
export function formatNumber(value: number, code: string, options: Intl.NumberFormatOptions = {}) {
	return new Intl.NumberFormat(formatsOf(code), options).format(value);
}

const UNITS = ['kilobyte', 'megabyte', 'gigabyte', 'terabyte'] as const;

/**
 * A size in decimal units (1 kB = 1000 bytes): "512 B", "742 kB", "42.3 MB", "1.5 GB".
 * No decimals for B and kB, at most one from MB up. Intl names the units from kB up;
 * its "byte" is no label, so bytes are written "B".
 */
export function formatBytes(bytes: number, code: string) {
	if (!Number.isFinite(bytes) || bytes < 0) throw new Error(`formatBytes: ${bytes} is no size`);
	if (Math.round(bytes) < 1000) return `${formatNumber(Math.round(bytes), code)} B`;
	const digits = (i: number) => (i === 0 ? 0 : 1);
	const shown = (v: number, i: number) => Math.round(v * 10 ** digits(i)) / 10 ** digits(i);
	let i = 0;
	let value = bytes / 1000;
	// Move up a unit when rounding would show 1000 of this one: 999,960 bytes are 1 MB, not 1,000 kB
	while (i < UNITS.length - 1 && shown(value, i) >= 1000) {
		value /= 1000;
		i++;
	}
	return new Intl.NumberFormat(formatsOf(code), { style: 'unit', unit: UNITS[i], unitDisplay: 'short', maximumFractionDigits: digits(i) }).format(value);
}

/* ---------- the build's check of docs prose ---------- */

const MONTHS = 'Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?';

/** What the Formats rules in README.md forbid in prose, with the reason the build gives. */
const RULES: [RegExp, string][] = [
	// Case-sensitive, so the German "gib" is no GiB
	[/\b\d[\d.,]*\s?(?:KiB|MiB|GiB|TiB|Kibit|Mibit|Gibit)\b|\b(?:KiB|MiB|GiB|TiB|[Kk]ibibytes?|[Mm]ebibytes?|[Gg]ibibytes?)\b/g, 'a binary unit; write kB, MB or GB (1 kB = 1000 bytes)'],
	[/\b\d[\d.,]*\s?KB\b/g, 'write kB, not KB'],
	[/\b\d{1,2}(?::\d{2})?\s?(?:AM|PM|[ap]\.m\.)(?!\w)|\b\d{1,2}(?::\d{2})?(?:am|pm)\b/g, 'a 12-hour time; write 24-hour times (15:00)'],
	[new RegExp(`\\b(?:${MONTHS})\\.? \\d{1,2}(?:st|nd|rd|th)?, \\d{4}\\b`, 'g'), 'a month-first date; write "2 December 2026" (or "2 Dec 2026" where the console shows it)']
];

/**
 * The places in a docs page's Markdown that break the Formats rules, as line numbers
 * of the text given and a message. Code blocks and inline code are not prose and are
 * left out: they show what the reader types or what a program prints.
 */
export function formatProblems(markdown: string) {
	const blank = (s: string) => s.replace(/[^\n]/g, ' ');
	const prose = markdown
		.replace(/^[ \t]*(`{3,}|~{3,})[^\n]*\n[\s\S]*?\n[ \t]*\1[^\n]*$/gm, blank)
		.replace(/(`+)[^`\n][\s\S]*?\1/g, blank);
	const found = RULES.flatMap(([re, message]) => [...prose.matchAll(re)].map((m) => ({ at: m.index, text: m[0], message })));
	return found.sort((a, b) => a.at - b.at).map(({ at, text, message }) => ({ line: prose.slice(0, at).split('\n').length, text, message }));
}
