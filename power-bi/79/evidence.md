---
plane: PowerBI
spotultra_id: "79"
operation_id: Capacities_PatchWorkload
capability: capacities/workloads/patch
method: PATCH
path: /v1.0/myorg/capacities/{capacityId}/Workloads/{workloadName}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 79 — Capacities_PatchWorkload

## Spec source

`tools/sources/authoring/capacities/actions/workloads.json` — the operation located by `"x-spotultra-spotultra-id": "79"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/workloads.json` (spec record)

Changes the state of a specific workload to Enabled or Disabled. When enabling a workload, specify the percentage of maximum memory that the workload can consume. (`paths["/v1.0/myorg/capacities/{capacityId}/Workloads/{workloadName}"]["patch"].summary`)
Workload APIs aren't relevant for Gen2 capacities. (`paths["/v1.0/myorg/capacities/{capacityId}/Workloads/{workloadName}"]["patch"].description`)
Required Scope: Capacity.ReadWrite.All. (`paths["/v1.0/myorg/capacities/{capacityId}/Workloads/{workloadName}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/capacities/patch-workload

Request: `PATCH https://api.powerbi.com/v1.0/myorg/capacities/{capacityId}/Workloads/{workloadName}`.
URI parameters: `capacityId` (path, required, string uuid) — the capacity ID; `workloadName` (path, required, string) — the name of the workload.
Request body (`PatchWorkloadRequest`): `state` (required, `WorkloadState`: Disabled, Enabled, or Unsupported) and `maxMemoryPercentageSetByUser` (integer, optional) — the percentage of maximum memory the workload can consume.
`Unsupported` can't be set by the user in a Patch Workload call — that state means the workload isn't supported by the current capacity SKU.
Response 200: OK, no response body.
