---
plane: Fabric
spotultra_id: "470"
operation_id: Items_CreateMLExperiment
capability: ml/ml-experiment/create
method: POST
path: /v1/workspaces/{workspaceId}/mlExperiments
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 470 — Items_CreateMLExperiment

## Spec source

`tools/sources/authoring/ml/actions/ml-experiment.json` — the operation located by `"x-spotultra-spotultra-id": "470"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/ml/actions/ml-experiment.json` (spec record)

Creates a machine learning experiment in the specified workspace. (`paths["/v1/workspaces/{workspaceId}/mlExperiments"]["post"].summary`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/mlExperiments"]["post"].description`)
"This API does not support create an machine learning experiment with definition." (`paths["/v1/workspaces/{workspaceId}/mlExperiments"]["post"].description`) — ML Experiment items have no definition payload at creation; only metadata (`displayName`, `description`, `folderId`, `sensitivityLabelSettings`) is accepted.
Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/mlExperiments"]["post"].description`)
Required Delegated Scopes: MLExperiment.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mlExperiments"]["post"].description`)
Limitations: to create a machine learning experiment, the workspace must be on a supported Fabric capacity. (`paths["/v1/workspaces/{workspaceId}/mlExperiments"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mlexperiment/items/create-ml-experiment

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
Request body (`CreateMLExperimentRequest`): `displayName` (required) — must follow item-type naming rules; `description` (optional, max 256 characters); `folderId` (optional — the workspace is used as the folder if not specified); `sensitivityLabelSettings` (optional).
Responses: 201 Created returns the new `MLExperiment` object; 202 Accepted indicates provisioning is in progress and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers to track the long-running operation.
Other error codes: `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`, `WorkspaceItemsLimitExceeded`.

## Upstream change

The spec copy was brought to `mlExperiment/swagger.json` paths["/workspaces/{workspaceId}/mlExperiments"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`
