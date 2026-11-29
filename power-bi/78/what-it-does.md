---
plane: PowerBI
spotultra_id: "78"
operation_id: Capacities_GetWorkload
capability: capacities/workloads/get
method: GET
path: /v1.0/myorg/capacities/{capacityId}/Workloads/{workloadName}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 78 — Capacities_GetWorkload

## Operation

GET `/v1.0/myorg/capacities/{capacityId}/Workloads/{workloadName}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the current state of one named workload on a Power BI capacity, identified by both the capacity's ID and the workload's name (for example, Dataflows or PaginatedReports).

It answers a single, targeted question — is this particular workload enabled, disabled, or unsupported on this capacity, and if enabled, how much memory can it use — without returning information about any other workload on the capacity.

Per the spec and Microsoft's documentation, workload APIs aren't relevant for Gen2 capacities.

## What it returns or changes

The response is a `Workload` object with:

- `name` — the workload's name.
- `state` — Disabled, Enabled, or Unsupported.
- `maxMemoryPercentageSetByUser` — the percentage of maximum memory the workload can consume, present when the workload is enabled.

No tenant or capacity state is changed by this call.

## Who can call it and at what scope

Results are scoped to the single named workload on the single capacity identified in the path, not tenant-wide. The caller needs the delegated scope Capacity.Read.All or Capacity.ReadWrite.All.

## Limitations

Workload APIs aren't relevant for Gen2 capacities. No rate limits, pagination, or preview/beta flags are stated in the spec or the Microsoft documentation.
