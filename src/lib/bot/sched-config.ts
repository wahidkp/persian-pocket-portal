/** Single place for the scheduler's tuning values (src/lib/bot/sched-*.ts). */

/**
 * Managed schedules accept five-field cron only, so the tick route is called once per minute.
 * Every interval offered in the menu is therefore a whole number of minutes.
 */
export const TICK_SECONDS = 60;
/** Interval options per task group (seconds); first = minimum. */
export const INTERVAL_OPTIONS = [60, 300, 900, 1800] as const;
export const MIN_INTERVAL_SECONDS = INTERVAL_OPTIONS[0];
/** A group is due when now - last_run >= interval - tolerance (absorbs tick start jitter). */
export const DUE_TOLERANCE_MS = 3000;
/** Work budget of one tick; the managed call must return quickly. */
export const TICK_BUDGET_MS = 8000;
export const TICK_LOCK_NAME = "tick";
export const TICK_LOCK_SECONDS = 25;
/** One panel request per server, bounded. */
export const PANEL_TIMEOUT_MS = 3000;
/** ~25 Telegram messages per second. */
export const SEND_GAP_MS = 40;
/** A send is not started when less than this remains before the tick deadline. */
export const SEND_RESERVE_MS = 1500;
/** Status: 🟢 while the last heartbeat is younger than this; otherwise 🔴 (cron not calling). */
export const STATUS_ALIVE_MS = 150_000;
/** "Expired" alerts are only sent for services that expired within this window (no ancient backlog). */
export const EXPIRED_LOOKBACK_MS = 7 * 86_400_000;
export const EVENT_RETENTION_MS = 7 * 86_400_000;
export const STATS_RETENTION_MS = 3 * 86_400_000;
export const CLEANUP_EVERY_MS = 3_600_000;
export const REPORT_EVENTS = 5;

export type ThresholdKey =
  | "usage_percent"
  | "expiry_days"
  | "health_fail_count"
  | "payment_overdue_min"
  | "payment_repeat_hours";
export const THRESHOLD_RANGE: Record<ThresholdKey, { min: number; max: number }> = {
  usage_percent: { min: 50, max: 99 },
  expiry_days: { min: 1, max: 30 },
  health_fail_count: { min: 1, max: 10 },
  payment_overdue_min: { min: 5, max: 1440 },
  payment_repeat_hours: { min: 1, max: 48 },
};

export type GroupKey = "fast" | "expiry" | "payments";
export const GROUPS: GroupKey[] = ["fast", "expiry", "payments"];

export type AlertToggle =
  | "alert_usage85"
  | "alert_usage100"
  | "alert_exp5"
  | "alert_expired"
  | "alert_health"
  | "alert_payments";
export const ALERT_TOGGLES: AlertToggle[] = [
  "alert_usage85",
  "alert_usage100",
  "alert_exp5",
  "alert_expired",
  "alert_health",
  "alert_payments",
];

/** Hidden maintenance tasks moved from the old jobs at their previous intervals. */
export type MaintenanceKey = "pex" | "sex" | "cln";
export const MAINTENANCE: { key: MaintenanceKey; seconds: number }[] = [
  { key: "pex", seconds: 60 }, // expire unpaid card payments + tell the user
  { key: "sex", seconds: 300 }, // mark expired services
  { key: "cln", seconds: 3600 }, // old log cleanup
];
