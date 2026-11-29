---
plane: Fabric
spotultra_id: "42"
operation_id: DeploymentPipelines_ListDeploymentPipelineStageItems
capability: deployment-lifecycle/pipeline-stages/list-items
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/items
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 42 — DeploymentPipelines_ListDeploymentPipelineStageItems

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/pipeline-stages.json` — the operation located by `"x-spotultra-spotultra-id": "42"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/pipeline-stages.json` (spec record)

"Returns the supported items from the workspace assigned to the specified stage of the specified deployment pipeline." (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/items"]["get"].summary`)
Permissions: "The caller must have an *admin* deployment pipelines role. The user must be at least a workspace contributor assigned to the specified stage." (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/items"]["get"].description`)
Required Delegated Scopes: "Pipeline.Read.All or Pipeline.ReadWrite.All" (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/items"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/deployment-pipelines/list-deployment-pipeline-stage-items

Supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/items`, with an optional `continuationToken` query parameter for retrieving the next page of results.
Response: a `DeploymentPipelineStageItems` object with a `value` array of `DeploymentPipelineStageItem` items, each carrying `itemId`, `itemType` (enum, e.g. Dashboard, Report, SemanticModel, Lakehouse, Notebook, Warehouse, and many other Fabric item types), `itemDisplayName`, `sourceItemId` (applicable only when the caller has at least contributor access to the source stage workspace), `targetItemId` (applicable only when the caller has at least contributor access to the target stage workspace), and `lastDeploymentTime`.
Pagination: the response can carry `continuationToken` and `continuationUri` for the next result-set batch; both are removed from the response when there are no more records.
Error handling: a `429 Too Many Requests` response includes a `Retry-After` header stating how long to wait before retrying.
