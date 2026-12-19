---
title: "Welcome: SQL Server posts with real output"
date: 2026-12-12T12:00:00+05:30
description: "What to expect here, and how a typical post shows queries, result grids and execution plans."
tags: ["sql-server", "welcome"]
categories: ["Announcements"]
---

Welcome to the M A SRINIVAS SQL Server blog. Posts here follow one simple pattern: **the script, the output, and what the output means.** This first post doubles as a sample of how everything is displayed.

## Code you can copy

T-SQL gets syntax highlighting and a copy button.

```sql
SELECT TOP (5)
       wait_type,
       waiting_tasks_count,
       wait_time_ms,
       signal_wait_time_ms
FROM   sys.dm_os_wait_stats
WHERE  wait_type NOT IN (N'SLEEP_TASK', N'LAZYWRITER_SLEEP', N'XE_TIMER_EVENT')
ORDER BY wait_time_ms DESC;
```

## Results as a grid

Output appears the way you would see it in SSMS: row numbers, right-aligned numbers, and `NULL` marked clearly.

{{< resultgrid caption="Top waits (illustrative values)" >}}
wait_type	waiting_tasks_count	wait_time_ms	signal_wait_time_ms
PAGEIOLATCH_SH	184220	9215340	41230
CXPACKET	96110	7120555	310440
WRITELOG	75430	2214870	18900
ASYNC_NETWORK_IO	40210	1890422	NULL
LCK_M_X	1850	1344100	2210
{{< /resultgrid >}}

{{< callout type="note" title="Sample data" >}}
The numbers above are made up to show the layout. Posts that follow use output captured from real test instances.
{{< /callout >}}

## Execution plans and screenshots

Screenshots open full size when clicked, and the caption comes from the image title.

![Sample execution plan with an index seek and a key lookup](execution-plan-sample.svg "A key lookup carrying most of the cost is a classic sign of a missing covering index.")

## Ordinary tables work too

| Technique | Best for | Watch out for |
|---|---|---|
| Covering index | Hot, read-heavy queries | Extra write and storage cost |
| Filtered index | Queries on a small, well-defined subset | Parameter sniffing and plan matching |
| Query rewrite | Non-sargable predicates | Needs regression testing |

## Your turn

Every post ends with a feedback box and a comment thread. Tell me what worked, what was unclear, and what you would like covered next. If you'd like new posts in your inbox, use the subscribe box below.
