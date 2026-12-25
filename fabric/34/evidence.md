---
plane: Fabric
spotultra_id: "34"
operation_id: DeploymentPipelines_GetDeploymentPipelineOperation
capability: deployment-lifecycle/pipeline-operations/get
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/operations/{operationId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 34 — DeploymentPipelines_GetDeploymentPipelineOperation

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/pipeline-operations.json` — the operation located by `"x-spotultra-spotultra-id": "34"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/pipeline-operations.json` (spec record)

Returns the details of the specified deploy operation performed on the specified deployment pipeline, including the deployment execution plan. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/operations/{operationId}"]["get"].summary`)
Permissions: the caller must have an admin deployment pipelines role. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/operations/{operationId}"]["get"].description`)
Required Delegated Scopes: Pipeline.Read.All or Pipeline.ReadWrite.All. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/operations/{operationId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/deployment-pipelines/get-deployment-pipeline-operation

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/deploymentPipelines/{deploymentPipelineId}/operations/{operationId}`.
Response type on 200 OK is `DeploymentPipelineOperationExtendedInfo`, which extends the base operation record with an `executionPlan` containing the ordered list of `DeploymentExecutionStep` entries — each step carries an index, description, status, preDeploymentDiffState (New, Different, or NoDifference), sourceAndTarget item details, and an error object if the step failed.
The base operation fields — id, type, status, lastUpdatedTime, executionStartTime, executionEndTime, sourceStageId, targetStageId, performedBy, preDeploymentDiffInformation, note — are the same fields returned by the list operation for each entry.
429 Too Many Requests returns a `Retry-After` header indicating how long to wait before retrying.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/deploymentPipelines/{deploymentPipelineId}/operations/{operationId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[executionPlan.steps].items.members[error.moreDetails].items.members[+parameters]`
- `response.variants[200].members[executionPlan.steps].items.members[+error.parameters]`

## Service behaviour

The steps have the shape that `fabric/32` returns. On 2026-12-25 (UTC), in a development tenant, a deployment with a deployment plan succeeded, and the step that ran a job (`FabricJob`) had no `sourceAndTarget.sourceItemId`. The spec copy required the member; it no longer does, and the contract does not promise it. This operation was not read for such a deployment.
