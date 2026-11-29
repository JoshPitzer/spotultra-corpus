---
plane: PowerBI
spotultra_id: "77"
operation_id: Capacities_GetWorkloads
capability: capacities/workloads/list
method: GET
path: /v1.0/myorg/capacities/{capacityId}/Workloads
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 77 — Capacities_GetWorkloads

## Spec source

`tools/sources/authoring/capacities/actions/workloads.json` — the operation located by `"x-spotultra-spotultra-id": "77"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/workloads.json` (spec record)

Returns the current state of the specified capacity workloads. If a workload is enabled, the percentage of maximum memory that the workload can consume is also returned. (`paths["/v1.0/myorg/capacities/{capacityId}/Workloads"]["get"].summary`)
Workload APIs aren't relevant for Gen2 capacities. (`paths["/v1.0/myorg/capacities/{capacityId}/Workloads"]["get"].description`)
Required Scope: Capacity.Read.All or Capacity.ReadWrite.All. (`paths["/v1.0/myorg/capacities/{capacityId}/Workloads"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/capacities/get-workloads

Request: `GET https://api.powerbi.com/v1.0/myorg/capacities/{capacityId}/Workloads`.
URI parameter: `capacityId` (path, required, string uuid) — the capacity ID.
Response 200: `Workloads` object, containing `value`, an array of `Workload` items, each with `name` (string), `state` (`WorkloadState`: Disabled, Enabled, or Unsupported), and `maxMemoryPercentageSetByUser` (integer).
`Unsupported` means the workload is unsupported by the current capacity SKU and can't be enabled; that value can't be set by the user in a Patch Workload call.
