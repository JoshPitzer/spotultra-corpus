---
plane: Fabric
spotultra_id: "28"
operation_id: DeploymentPipelines_CreateDeploymentPipeline
capability: deployment-lifecycle/deployment-pipelines/create
method: POST
path: /v1/deploymentPipelines
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 28 — DeploymentPipelines_CreateDeploymentPipeline

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` — the operation located by `"x-spotultra-spotultra-id": "28"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` (spec record)

Creates a new deployment pipeline. (`paths["/v1/deploymentPipelines"]["post"].summary`)
Permissions: service principals must have permission granted by a Fabric administrator (see "Service principals can create workspaces, connections, and deployment pipelines" (`paths["/v1/deploymentPipelines"]["post"].description`)).
Required Delegated Scopes: Pipeline.ReadWrite.All. (`paths["/v1/deploymentPipelines"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/deployment-pipelines/create-deployment-pipeline

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/deploymentPipelines`.
Request body (`CreateDeploymentPipelineRequest`): `displayName` (required, string, maxLength 256), `stages` (required, array of `DeploymentPipelineStageRequest`, each with `displayName`, optional `description`, optional `isPublic`), `description` (optional, string, maxLength 1024).
Response 201 Created returns a `DeploymentPipelineExtendedInfo`: `id`, `displayName`, `description`, and the created `stages` (each with generated `id`, `order`, `displayName`, `description`, `isPublic`).
429 Too Many Requests: the service rate limit was exceeded; the server returns a `Retry-After` header.
