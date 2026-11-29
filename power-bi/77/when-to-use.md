---
plane: PowerBI
spotultra_id: "77"
operation_id: Capacities_GetWorkloads
capability: capacities/workloads/list
method: GET
path: /v1.0/myorg/capacities/{capacityId}/Workloads
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 77 — Capacities_GetWorkloads

## Use this when

- You want to see every workload configured on a capacity and its current state in one call.
- You need to check which workloads (like Dataflows or Paginated Reports) are enabled versus disabled on a capacity.
- You want to review the memory percentage each enabled workload is allowed to consume, across all workloads at once.
- You're auditing a capacity's workload configuration before deciding what to change.
- You want to confirm whether a workload is unsupported on the current capacity SKU.
- You're building a report or dashboard of capacity workload settings and need the full list in a single request.
