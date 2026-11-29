---
plane: Fabric
spotultra_id: "12"
operation_id: CapacitySettings_GetSparkSettings_(beta)
capability: capacities/spark-settings/get
method: GET
path: /v1/capacities/{capacityId}/spark/settings?beta=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 12 — CapacitySettings_GetSparkSettings_(beta)

## Spec source

`tools/sources/authoring/capacities/actions/spark-settings.json` — the operation located by `"x-spotultra-spotultra-id": "12"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/capacities/actions/spark-settings.json` (spec record)

"Get capacity spark settings." (`paths["/v1/capacities/{capacityId}/spark/settings?beta=true"]["get"].summary`)
"This API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. When calling this API, callers must specify `true` as the value for the query parameter `beta`." (`paths["/v1/capacities/{capacityId}/spark/settings?beta=true"]["get"].description`)
Permissions: "The caller must be a capacity contributor or a capacity admin." (`paths["/v1/capacities/{capacityId}/spark/settings?beta=true"]["get"].description`)
Required Delegated Scopes: "Capacity.Read.All or Capacity.ReadWrite.All" (`paths["/v1/capacities/{capacityId}/spark/settings?beta=true"]["get"].description`)
Responses: 200 OK returns a `CapacitySparkSettings` object; 429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header; other status codes return an `ErrorResponse` with common error code "UnknownError - An error occurred." (`paths["/v1/capacities/{capacityId}/spark/settings?beta=true"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/spark/capacity-settings/get-spark-settings(beta)

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/capacities/{capacityId}/spark/settings?beta={beta}`
URI parameters: `capacityId` (path, required, uuid); `beta` (query, required, boolean).
`CapacitySparkSettings` has three fields, each of type `Enablement`. `jobBurstSupport` decides whether the burst factor counts toward the VCore cap of a single job: it does while the setting is on and does not while it is off. `workspaceCustomPoolsSupport` governs custom pools for Spark, which workspace admins can create while it is on, each sized to whatever compute the admins require. `workspaceStarterPoolStatus` is the switch for disabling starter pools across this capacity's attached workspaces. `Enablement` values are `Enabled` and `Disabled`.
Sample response: a 200 `CapacitySparkSettings` object carrying `workspaceCustomPoolsSupport`, `workspaceStarterPoolStatus`, and `jobBurstSupport`, each an `Enablement` string.
