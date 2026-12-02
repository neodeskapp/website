// How the site writes dates, numbers and sizes, in one place, so every page, the
// download page and the release card read the same (lead's formats standard,
// section 10). The locale is the page language's Formats locale from src/i18n.ts:
// en-GB for English, de-DE for German. Dates are in UTC everywhere, so a build on
// any machine writes the same day.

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
