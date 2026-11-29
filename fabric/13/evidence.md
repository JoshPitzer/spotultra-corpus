---
plane: Fabric
spotultra_id: "13"
operation_id: CapacitySettings_UpdateSparkSettings_(beta)
capability: capacities/spark-settings/update
method: PATCH
path: /v1/capacities/{capacityId}/spark/settings?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 13 — CapacitySettings_UpdateSparkSettings_(beta)

## Spec source

`tools/sources/authoring/capacities/actions/spark-settings.json` — the operation located by `"x-spotultra-spotultra-id": "13"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/spark-settings.json` (spec record)

"Update capacity spark settings." (`paths["/v1/capacities/{capacityId}/spark/settings?beta=true"]["patch"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. When calling this API, callers must specify `true` as the value for the query parameter `beta`." (`paths["/v1/capacities/{capacityId}/spark/settings?beta=true"]["patch"].description`)
Permissions: "The caller must be a capacity admin." (`paths["/v1/capacities/{capacityId}/spark/settings?beta=true"]["patch"].description`)
Required Delegated Scopes: "Capacity.ReadWrite.All" (`paths["/v1/capacities/{capacityId}/spark/settings?beta=true"]["patch"].description`)
Responses: 200 OK returns the updated `CapacitySparkSettings` object; 429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header; other status codes return an `ErrorResponse` with common error code "UnknownError - An error occurred." (`paths["/v1/capacities/{capacityId}/spark/settings?beta=true"]["patch"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/spark/capacity-settings/update-spark-settings(beta)

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/capacities/{capacityId}/spark/settings?beta={beta}`
URI parameters: `capacityId` (path, required, uuid); `beta` (query, required, boolean).
Request body (`UpdateCapacitySparkSettingsRequest`, all fields optional), each field of type `Enablement`: `jobBurstSupport` decides the VCore ceiling for any one job, with off holding every job to the maximum VCores that apply without the burst factor and on letting a job climb to the maximum VCores available once the burst factor is counted; `workspaceCustomPoolsSupport` governs custom pools for Spark, which workspace admins can create while it is on, each sized to whatever compute the admins require; `workspaceStarterPoolStatus` is the switch for disabling starter pools across this capacity's attached workspaces.
Sample request patches all three settings together, each an optional `Enablement` string in the body, with the 200 sample response echoing the same values back in all three members.
