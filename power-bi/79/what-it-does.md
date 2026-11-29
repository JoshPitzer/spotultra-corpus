---
plane: PowerBI
spotultra_id: "79"
operation_id: Capacities_PatchWorkload
capability: capacities/workloads/patch
method: PATCH
path: /v1.0/myorg/capacities/{capacityId}/Workloads/{workloadName}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 79 — Capacities_PatchWorkload

## Operation

PATCH `/v1.0/myorg/capacities/{capacityId}/Workloads/{workloadName}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation changes the state of one named workload on a Power BI capacity, setting it to Enabled or Disabled. When enabling a workload, the caller specifies the percentage of the capacity's maximum memory the workload is allowed to consume.

It targets exactly one workload identified by the capacity ID and workload name in the path; it does not touch any other workload's settings on the capacity.

Per the spec and Microsoft's documentation, workload APIs aren't relevant for Gen2 capacities.

## What it returns or changes

The call changes the capacity's stored configuration for the named workload: its `state` (Enabled or Disabled) and, when enabling, `maxMemoryPercentageSetByUser`. The request body requires `state`; `maxMemoryPercentageSetByUser` is optional and used when enabling the workload. A successful call returns 200 OK with no response body — the caller can confirm the new state with a subsequent get.

The `Unsupported` state can't be set through this operation; it only appears as a read result when the capacity's SKU doesn't support that workload.

## Who can call it and at what scope

The change is scoped to the single named workload on the single capacity identified in the path, not tenant-wide. The caller needs the delegated scope Capacity.ReadWrite.All.

## Limitations

Workload APIs aren't relevant for Gen2 capacities. The `Unsupported` workload state can't be set by the user through this call. No rate limits, pagination, or preview/beta flags are stated in the spec or the Microsoft documentation.
