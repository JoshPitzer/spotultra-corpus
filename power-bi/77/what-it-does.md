---
plane: PowerBI
spotultra_id: "77"
operation_id: Capacities_GetWorkloads
capability: capacities/workloads/list
method: GET
path: /v1.0/myorg/capacities/{capacityId}/Workloads
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 77 — Capacities_GetWorkloads

## Operation

GET `/v1.0/myorg/capacities/{capacityId}/Workloads` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation lists the full set of workloads configured on a Power BI capacity and returns each workload's current state. A capacity workload is a distinct feature area — such as Dataflows or Paginated Reports — that a capacity can dedicate memory to.

For every workload the capacity supports, the response reports whether it is enabled, disabled, or unsupported by the capacity's current SKU, and, when enabled, the percentage of the capacity's maximum memory that the workload is allowed to consume.

This is a read-only inventory call: it takes a snapshot of every workload's configuration in a single request rather than requiring one call per workload. Per the spec and Microsoft's documentation, workload APIs aren't relevant for Gen2 capacities.

## What it returns or changes

The response is a `Workloads` object with a `value` array. Each entry is a `Workload` with:

- `name` — the workload's name (for example, Dataflows, PaginatedReports).
- `state` — Disabled, Enabled, or Unsupported.
- `maxMemoryPercentageSetByUser` — the percentage of maximum memory the workload can consume, present when the workload is enabled.

No tenant or capacity state is changed by this call.

## Who can call it and at what scope

Results are scoped to the single capacity identified by the `capacityId` path parameter, not tenant-wide. The caller needs the delegated scope Capacity.Read.All or Capacity.ReadWrite.All.

## Limitations

Workload APIs aren't relevant for Gen2 capacities. No rate limits, pagination, or preview/beta flags are stated in the spec or the Microsoft documentation.
