---
plane: Fabric
spotultra_id: "38"
operation_id: DeploymentPipelines_ListDeploymentPipelineStages
capability: deployment-lifecycle/pipeline-stages/list
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 38 — DeploymentPipelines_ListDeploymentPipelineStages

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/pipeline-stages.json` — the operation located by `"x-spotultra-spotultra-id": "38"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/pipeline-stages.json` (spec record)

"Returns the specified deployment pipeline stages." (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/stages"]["get"].summary`)
Permissions: "The caller must have an *admin* deployment pipelines role." (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/stages"]["get"].description`)
Required Delegated Scopes: "Pipeline.Read.All or Pipeline.ReadWrite.All" (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/stages"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/deployment-pipelines/list-deployment-pipeline-stages

Supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/deploymentPipelines/{deploymentPipelineId}/stages`, with an optional `continuationToken` query parameter for retrieving the next page of results.
Response: a `DeploymentPipelineStages` object with a `value` array of `DeploymentPipelineStage` items, each carrying `id`, `order`, `displayName`, `description`, `workspaceId` (only when a workspace is assigned), `workspaceName` (only when a workspace is assigned and the caller has access to it), and `isPublic`.
Pagination: the response can carry `continuationToken` and `continuationUri` for the next result-set batch; both are removed from the response when there are no more records.
Error handling: a `429 Too Many Requests` response includes a `Retry-After` header stating how long to wait before retrying.
