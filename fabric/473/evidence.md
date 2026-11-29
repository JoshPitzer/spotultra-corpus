---
plane: Fabric
spotultra_id: "473"
operation_id: Items_UpdateMLExperiment
capability: ml/ml-experiment/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 473 — Items_UpdateMLExperiment

## Spec source

`tools/sources/authoring/ml/actions/ml-experiment.json` — the operation located by `"x-spotultra-spotultra-id": "473"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/ml/actions/ml-experiment.json` (spec record)

Updates the properties of the specified machine learning experiment. (`paths["/v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}"]["patch"].summary`)
Permissions: the caller must have *read and write* permissions for the ML experiment. (`paths["/v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}"]["patch"].description`)
Required Delegated Scopes: MLExperiment.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mlexperiment/items/update-ml-experiment

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
URI parameters: `workspaceId` (path, required), `mlExperimentId` (path, required).
Request body (`UpdateMLExperimentRequest`): `displayName` (optional) — must follow item-type naming rules; `description` (optional, max 256 characters). Only these two properties can be updated.
200 response schema is `MLExperiment`, reflecting the updated `displayName`/`description` alongside the item's other properties (id, type, workspaceId, properties.mlFlowExperimentId, sensitivityLabel).
Other error codes: `ItemNotFound`, `InvalidRequest` — invalid update request.

## Upstream change

The spec copy was brought to `mlExperiment/swagger.json` paths["/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
