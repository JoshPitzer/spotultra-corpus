---
plane: Fabric
spotultra_id: "472"
operation_id: Items_GetMLExperiment
capability: ml/ml-experiment/get
method: GET
path: /v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 472 — Items_GetMLExperiment

## Spec source

`tools/sources/authoring/ml/actions/ml-experiment.json` — the operation located by `"x-spotultra-spotultra-id": "472"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/ml/actions/ml-experiment.json` (spec record)

Returns properties of the specified machine learning experiment. (`paths["/v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the ML experiment. (`paths["/v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}"]["get"].description`)
Required Delegated Scopes: MLExperiment.Read.All or MLExperiment.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mlexperiment/items/get-ml-experiment

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — No.
URI parameters: `workspaceId` (path, required), `mlExperimentId` (path, required).
200 response schema is `MLExperiment`, including `id`, `displayName`, `description`, `type`, `workspaceId`, `properties.mlFlowExperimentId`, and `sensitivityLabel`.
Other error codes: `ItemNotFound` — the requested item was not found.

## Upstream change

The spec copy was brought to `mlExperiment/swagger.json` paths["/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
