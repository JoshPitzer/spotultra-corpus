---
plane: Fabric
spotultra_id: "33"
operation_id: DeploymentPipelines_ListDeploymentPipelineOperations
capability: deployment-lifecycle/pipeline-operations/list
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/operations
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 33 — DeploymentPipelines_ListDeploymentPipelineOperations

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/pipeline-operations.json` — the operation located by `"x-spotultra-spotultra-id": "33"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/pipeline-operations.json` (spec record)

Returns a list of the up-to-20 most recent deploy operations performed on the specified deployment pipeline. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/operations"]["get"].summary`)
Permissions: the caller must have an admin deployment pipelines role. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/operations"]["get"].description`)
Required Delegated Scopes: Pipeline.Read.All or Pipeline.ReadWrite.All. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/operations"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/deployment-pipelines/list-deployment-pipeline-operations

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/deploymentPipelines/{deploymentPipelineId}/operations`, with an optional `continuationToken` query parameter for retrieving the next page of results.
Response type on 200 OK is `DeploymentPipelineOperations`, a collection wrapper carrying a `value` array of `DeploymentPipelineOperation` items plus `continuationToken`/`continuationUri` for paging.
Each `DeploymentPipelineOperation` carries id, type (currently only `Deploy`), status (`NotStarted`, `Running`, `Succeeded`, `Failed`), lastUpdatedTime, executionStartTime, executionEndTime, sourceStageId, targetStageId, performedBy (the principal — user, service principal, service principal profile, group, or entire tenant — that performed the operation), preDeploymentDiffInformation (counts of new/different/no-difference items), and note.
429 Too Many Requests returns a `Retry-After` header indicating how long to wait before retrying.
