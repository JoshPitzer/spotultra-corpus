---
plane: PowerBI
spotultra_id: "6"
operation_id: Admin_GetActivityEvents
capability: tenant-inventory-audit/tenant-audit-reads/activity-events
method: GET
path: /v1.0/myorg/admin/activityevents
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 6 — Admin_GetActivityEvents

## Use this when

- You need to know what users across the whole tenant did in Power BI during a specific time window.
- You're investigating a specific user's actions, such as which reports or dashboards they viewed, and when.
- You want to confirm whether a specific type of activity, such as viewing a report, occurred anywhere in the organization during a given day.
- You're building a compliance or security record of tenant activity and need the raw audit event stream for a date range.
- You need to page through a large volume of activity events for the same audit window using a continuation token.
- You want tenant-wide visibility into who accessed a particular workspace, report, or dashboard on a given day.
