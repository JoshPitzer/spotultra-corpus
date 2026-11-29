---
plane: PowerBI
spotultra_id: "78"
operation_id: Capacities_GetWorkload
capability: capacities/workloads/get
method: GET
path: /v1.0/myorg/capacities/{capacityId}/Workloads/{workloadName}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 78 — Capacities_GetWorkload

## Spec source

`tools/sources/authoring/capacities/actions/workloads.json` — the operation located by `"x-spotultra-spotultra-id": "78"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/workloads.json` (spec record)

Returns the current state of a workload. If the workload is enabled, the percentage of maximum memory that the workload can consume is also returned. (`paths["/v1.0/myorg/capacities/{capacityId}/Workloads/{workloadName}"]["get"].summary`)
Workload APIs aren't relevant for Gen2 capacities. (`paths["/v1.0/myorg/capacities/{capacityId}/Workloads/{workloadName}"]["get"].description`)
Required Scope: Capacity.Read.All or Capacity.ReadWrite.All. (`paths["/v1.0/myorg/capacities/{capacityId}/Workloads/{workloadName}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/capacities/get-workload

Request: `GET https://api.powerbi.com/v1.0/myorg/capacities/{capacityId}/Workloads/{workloadName}`.
URI parameters: `capacityId` (path, required, string uuid) — the capacity ID; `workloadName` (path, required, string) — the name of the workload.
Response 200: `Workload` object with `name` (string), `state` (`WorkloadState`: Disabled, Enabled, or Unsupported), and `maxMemoryPercentageSetByUser` (integer).
`Unsupported` means the workload is unsupported by the current capacity SKU and can't be enabled; that value can't be set by the user in a Patch Workload call.
