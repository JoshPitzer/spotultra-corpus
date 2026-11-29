---
plane: PowerBI
spotultra_id: "160"
operation_id: Datasets_GetDatasetsInGroup
capability: semantic-models/semantic-model/list
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 160 — Datasets_GetDatasetsInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/semantic-model.json` — the operation located by `"x-spotultra-spotultra-id": "160"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/semantic-model.json` (spec record)

Returns a list of datasets from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/datasets"]["get"].summary`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-datasets-in-group

Permissions: this API call can be called by a service principal profile (see Service principal profiles in Power BI Embedded).
Limitations: the caller must have Write permission on the dataset to get full content; a caller with Read permission only gets limited content in the response (the documented example shows only `id` and `name` returned for a read-only caller, versus the full field set for a caller with write permission).
Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets`, with required path parameter `groupId` (the workspace ID).
Response `Datasets` object wraps a `value` array of `Dataset` objects, with the same `Dataset` field set as the My-Workspace variant (`id`, `name`, `addRowsAPIEnabled`, `configuredBy`, `isRefreshable`, `isEffectiveIdentityRequired`, `isEffectiveIdentityRolesRequired`, `isOnPremGatewayRequired`, `targetStorageMode`, `queryScaleOutSettings`, `upstreamDataflows`, and more) when full content is returned.
