---
plane: PowerBI
spotultra_id: "12"
operation_id: Admin_GetRefreshables
capability: capacities/refreshables/list
method: GET
path: /v1.0/myorg/admin/capacities/refreshables
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 12 — Admin_GetRefreshables

## Use this when

- You need a single tenant-wide report of every dataset refresh's health across all Power BI capacities, not just the ones you personally administer.
- You're a Fabric administrator auditing refresh reliability organization-wide and want failure counts, average duration, and schedule details in one call.
- You want to spot the slowest or most failure-prone datasets across the whole tenant to prioritize troubleshooting.
- You're building a tenant-wide refresh monitoring dashboard and need one endpoint that already spans every capacity.
- You need to confirm which datasets have refresh schedules configured, and whether failure notifications are enabled, tenant-wide.
