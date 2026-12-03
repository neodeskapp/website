// Names the server dropped when it gave every time, number and amount its unit (the
// formats standard): renamed environment variables, API fields, flags and file names.
// The build stops when a docs page still names one, code blocks included, since readers
// copy those. OLD_NAME_MENTIONS lists the few sentences that name one on purpose, to
// say it is gone or refused.   npm test
//
// A name matches as a whole word: `overage_rate` is old, `overage_rate_minor` is not.
// Names that are plain words in other places (`size`, `uptime`, `cpu`, `timeout`) are
// not listed, nor `cpu_usage` and its kin, which stay as alert condition types; check
// those by hand when the API renames them.

/** An old name and what to write instead. */
export interface OldName {
	name: string;
	now: string;
}

const renamed = (now: string, ...names: string[]): OldName[] => names.map((name) => ({ name, now }));

export const OLD_NAMES: OldName[] = [
	// The server's time zone
	...renamed('SERVER_TIMEZONE', 'BILLING_TIMEZONE'),
	...renamed('server_timezone', 'billing_timezone', 'invalid_billing_timezone'),
	...renamed('--server-timezone', '--billing-timezone'),
	// Money in minor units, currencies from ISO 4217
	...renamed('overage_rate_minor', 'overage_rate'),
	...renamed('hourly_rate_minor', 'hourly_rate'),
	...renamed('amount_included_minor', 'amount_included'),
	...renamed('amount_overage_minor, or overage_totals in the package preview', 'amount_overage'),
	...renamed('nothing: the currency list is gone', 'billing_currencies', 'billing currencies', 'currency-set', 'billing/currencies'),
	// Times as RFC 3339 instants
	...renamed('starts_at', 'start_ms'),
	...renamed('ends_at', 'end_ms', 'until_ms'),
	...renamed('run_starts_at', 'run_start_ms'),
	...renamed('run_ends_at', 'run_end_ms'),
	...renamed('created_at', 'created_ms'),
	...renamed('updated_at', 'updated_ms'),
	...renamed('pause_ends_at', 'paused_until_ms'),
	...renamed('started_at', 'started_ms'),
	...renamed('ended_at', 'ended_ms'),
	...renamed('last_data_at', 'last_ms'),
	...renamed('held_at', 'hold_ms'),
	...renamed('failing_since', 'failing_since_ms'),
	...renamed('last_success_at', 'last_success_ms'),
	...renamed('last_failure_at', 'last_failure_ms'),
	...renamed('next_attempt_at', 'next_ms'),
	// Units in the name
	...renamed('memory_alloc_bytes', 'memory_alloc_mb'),
	...renamed('memory_sys_bytes', 'memory_sys_mb'),
	...renamed('avg_uptime_seconds', 'avg_uptime_secs'),
	...renamed('avg_beat_age_seconds', 'avg_beat_age_secs'),
	...renamed('relay_relayed_sessions', 'relay_total_relayed'),
	...renamed('bandwidth_transferred_bytes', 'bandwidth_bytes_transferred'),
	...renamed('time_since_last_beat_seconds', 'time_since_last_beat_secs', 'time_since_last_beat'),
	...renamed('compliance_percent', 'compliance_rate'),
	...renamed('hold_grace_minutes', 'hold_grace_min'),
	...renamed('max_session_duration_minutes', 'max_session_duration'),
	...renamed('idle_lock_timeout_minutes', 'idle_lock_timeout'),
	...renamed('heartbeat_interval_seconds', 'heartbeat_interval'),
	...renamed('bandwidth_bps', 'bandwidth_kb', 'bandwidth_mbps'),
	...renamed('frame_loss_percent', 'frame_loss'),
	...renamed('max_bps', 'max_kbps'),
	...renamed('tz_offset_minutes', 'tz_offset'),
	...renamed('relayed_sessions', 'total_relayed'),
	...renamed('transferred_bytes', 'bytes_transferred'),
	...renamed('heapUsedBytes', 'heapUsed', 'memoryUsage'),
	...renamed('heapTotalBytes', 'heapTotal'),
	...renamed('memory_total_bytes', 'memory_total_mb'),
	...renamed('memory_used_bytes', 'memory_used_mb'),
	...renamed('memory_bytes', 'memory_gb', 'memory_mb'),
	...renamed('uptime_seconds', 'uptime_secs'),
	...renamed('duration_seconds', 'duration_secs'),
	...renamed('total_active_seconds', 'total_active_secs'),
	...renamed('total_seconds', 'total_secs'),
	...renamed('total_idle_seconds', 'total_idle_secs'),
	...renamed('avg_ram_bytes', 'avg_ram_mb'),
	...renamed('duration_minutes', 'duration_min'),
	...renamed('grace_minutes', 'grace_min'),
	...renamed('cooldown_seconds', 'cooldown_secs'),
	...renamed('conn_timeout_seconds', 'conn_timeout_sec'),
	...renamed('avg_latency_ms', 'avg_latency'),
	...renamed('max_bandwidth_bps', 'max_bandwidth_mbps'),
	...renamed('--max-bandwidth-bps', '--max-bandwidth-mbps'),
	...renamed('up_bytes', 'bytes_up'),
	...renamed('down_bytes', 'bytes_down'),
	...renamed('piece_max_bytes', 'piece_max'),
	...renamed('transferredBytes', 'bytesTransferred'),
	...renamed('artifact_size_bytes', 'artifact_size'),
	...renamed('remainingDays', 'daysLeft'),
	...renamed('remainingSeconds', 'secondsLeft'),
	...renamed('memTotalBytes', 'memTotal'),
	...renamed('errorPercent', 'errorRate'),
	...renamed('nodeUptimeSeconds', 'nodeUptime'),
	...renamed('cpu_limit_percent', 'cpu_limit'),
	...renamed('ram_limit_percent', 'ram_limit'),
	...renamed('bandwidth_limit_bps', 'bandwidth_limit'),
	...renamed('disk_quota_bytes', 'disk_quota'),
	...renamed('received_bps', 'received_per_second'),
	...renamed('transmitted_bps', 'transmitted_per_second'),
	// Token lifetimes, and the CDAP SDKs' and bridges' options
	...renamed('expires_in_seconds', 'expires_in'),
	...renamed('heartbeat_seconds', 'heartbeat_sec'),
	...renamed('timeout_seconds', 'timeout_sec'),
	...renamed('poll_interval_seconds', 'poll_interval_sec'),
	...renamed('reconnect_seconds', 'reconnect_sec'),
	...renamed('max_reconnect_seconds', 'max_reconnect'),
	...renamed('heartbeatSeconds', 'heartbeatSec'),
	...renamed('reconnectSeconds', 'reconnectSec'),
	...renamed('maxReconnectSeconds', 'maxReconnect'),
	// Export file names and language keys
	...renamed('billing-reports-YYYY-MM-DD.csv', 'billing-reports-YYYYMMDD'),
	...renamed('<type>-report-YYYY-MM-DD.csv', 'neodesk_<type>_'),
	...renamed('api_errors.input_too_large', 'input_too_large_max_1_mb')
];

/**
 * The sentences that may name an old name on purpose, each on one page (by slug, in
 * every language): to say the name is no longer read or is refused. Only the text a
 * sentence matches is left out of the check; the rest of the page is checked as usual.
 */
export const OLD_NAME_MENTIONS: { page: string; sentence: RegExp }[] = [
	// The checklist for updating from an older version
	{ page: 'operations/updating', sentence: /`BILLING_TIMEZONE` is no longer read\./g },
	{ page: 'operations/updating', sentence: /`BILLING_TIMEZONE` wird nicht mehr gelesen\./g },
	{ page: 'operations/updating', sentence: /API\s+fields\s+such\s+as\s+`overage_rate`\s+are\s+now\s+`overage_rate_minor`/g },
	{ page: 'operations/updating', sentence: /API-Felder\s+wie\s+`overage_rate`\s+heißen\s+jetzt\s+`overage_rate_minor`/g },
	// The refusal of a CDAP manifest with the old field
	{ page: 'development/cdap-protocol', sentence: /A manifest that names it `heartbeat_interval` is refused/g },
	{ page: 'development/cdap-protocol', sentence: /Ein Manifest, das ihn `heartbeat_interval` nennt, wird/g },
	// The Node SDK's refusal of an old option
	{ page: 'development/cdap-sdks', sentence: /an option under its old name \(`heartbeatSec`\) throws/g },
	{ page: 'development/cdap-sdks', sentence: /eine Option unter ihrem alten Namen \(`heartbeatSec`\) wirft/g },
	// The server's refusal message, quoted
	{ page: 'development/api', sentence: /"max_bandwidth_mbps is now named max_bandwidth_bps \(bits per second, not megabits\); send max_bandwidth_bps"/g }
];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** One pattern for every name, each as a whole word: no letter, digit, _ or - next to it. */
const PATTERN = new RegExp(`(?<![\\w-])(?:${[...OLD_NAMES].sort((a, b) => b.name.length - a.name.length).map((o) => escape(o.name)).join('|')})(?![\\w-])`, 'g');

const NOW = new Map(OLD_NAMES.map((o) => [o.name, o.now]));

/**
 * Every old name in the text of a page, with its line number and what it is called now,
 * leaving out the sentences OLD_NAME_MENTIONS allows on that page.
 */
export function oldNameProblems(text: string, page = '') {
	// Blank out the allowed sentences, keeping line breaks so line numbers stay
	let checked = text;
	for (const m of OLD_NAME_MENTIONS.filter((x) => x.page === page)) checked = checked.replace(m.sentence, (s) => s.replace(/[^\n]/g, ' '));
	return [...checked.matchAll(PATTERN)].map((m) => ({
		line: text.slice(0, m.index).split('\n').length,
		text: m[0],
		now: NOW.get(m[0]) ?? ''
	}));
}
