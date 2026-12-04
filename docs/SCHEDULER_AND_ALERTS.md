# Scheduler and alerts

## How it runs
- One managed HTTP schedule `apexnet-tick` (`* * * * *`) → `POST /api/public/cron/tick`.
  Managed schedules accept five-field cron only, so the tick is once per minute and the
  shortest interval in the menu is 1 minute. The request is authenticated by the platform's
  managed cron credential (`authenticateCronRequest`); wrong or missing credential → 401.
- `runTick` (`src/lib/bot/sched-engine.ts`): lock `tick` (25 s lease, overlapping ticks skip) →
  heartbeat `last_tick_at` → if enabled, run every due group in parallel, isolated from each other →
  save `last_run_*` of successful groups → hourly stats row, events, hourly cleanup.
- Groups: `fast` (alerts 1, 2, 5: one panel request per server, 3 s), `expiry` (alerts 3, 4),
  `payments` (alert 6), hidden maintenance `pex` (60 s), `sex` (300 s), `cln` (3600 s).
- Owner-only menu: «⚙️ تنظیمات» → «⏰ زمان‌بند» (callback prefix `sch:`).

## Data
- `scheduler_settings` (row id 1): switch, alert toggles, group intervals and last runs, thresholds,
  maintenance last runs.
- `scheduler_stats` (hourly), `scheduler_events` (7 days).
- Flags: `apexnet_services.warned_85/100/exp5/expired`, `alerts_muted`; `apexnet_servers.fail_count/
  down_notified/down_since`; `apexnet_payments.overdue_notified_at`.

## Removed (old system)
| Old item | Schedule | What it did | Now |
|---|---|---|---|
| schedule `apexnet-fast` → `/api/public/cron/fast` | every minute (5 s loop inside) | usage alerts V1/V2/D1/D2, server-health (SRV), overdue payments (STP) | deleted; replaced by alerts 1–6 |
| schedule `apexnet-watchdog` → `/api/public/cron/watchdog` | every 5 min | admin alerts when the scheduler stalled/failed | deleted |
| `apexnet-tick` jobs `ob` (outbox sender), `ual`/`srv`/`stp` | 1–5 min | queued alert delivery; disabled alert jobs | deleted (alerts send directly) |
| `apexnet-tick` job `pex` | 60 s | expire unpaid card payments and tell the user | maintenance `pex`, unchanged |
| `apexnet-tick` job `sex` | 300 s | mark expired services | maintenance `sex`, unchanged |
| `apexnet-tick` job `cln` | 3600 s | delete old logs | maintenance `cln`, unchanged |
| admin «🔔 هشدارها» screens, old «⏱ زمان‌بند» job screens | — | old alert/job settings | removed; new owner-only menu |

Old tables are kept and marked `DEPRECATED` in their comments.
