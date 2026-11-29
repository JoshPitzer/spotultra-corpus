---
plane: Fabric
spotultra_id: "469"
operation_id: Items_ListMLExperiments
capability: ml/ml-experiment/list
method: GET
path: /v1/workspaces/{workspaceId}/mlExperiments
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 469 — Items_ListMLExperiments

## Spec source

`tools/sources/authoring/ml/actions/ml-experiment.json` — the operation located by `"x-spotultra-spotultra-id": "469"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/ml/actions/ml-experiment.json` (spec record)

Returns a list of machine learning experiments from the specified workspace. (`paths["/v1/workspaces/{workspaceId}/mlExperiments"]["get"].summary`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/mlExperiments"]["get"].description`)
Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/mlExperiments"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mlExperiments"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mlexperiment/items/list-ml-experiments

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
URI parameters: `workspaceId` (path, required); `recursive` (query, boolean, default true — lists items in a folder and its nested folders when true, or just the folder when false); `rootFolderId` (query, uuid — filters items to a specific root folder; the workspace is used as the root folder if not provided); `continuationToken` (query — retrieves the next page of results).
200 response schema is `MLExperiments`, an object with a `value` array of `MLExperiment` items plus `continuationToken`/`continuationUri` for paging.
Sample response items include `id`, `displayName`, `description`, `type: "MLExperiment"`, `workspaceId`, and a `properties.mlFlowExperimentId`.
429 response includes a `Retry-After` header when the service rate limit is exceeded.
Other error codes: `InvalidItemType` — invalid item type.

## Upstream change

The spec copy was brought to `mlExperiment/swagger.json` paths["/workspaces/{workspaceId}/mlExperiments"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
