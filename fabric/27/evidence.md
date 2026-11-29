---
plane: Fabric
spotultra_id: "27"
operation_id: DeploymentPipelines_ListDeploymentPipelines
capability: deployment-lifecycle/deployment-pipelines/list
method: GET
path: /v1/deploymentPipelines
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 27 — DeploymentPipelines_ListDeploymentPipelines

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` — the operation located by `"x-spotultra-spotultra-id": "27"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` (spec record)

Returns a list of deployment pipelines the user can access. (`paths["/v1/deploymentPipelines"]["get"].summary`)
Required Delegated Scopes: Pipeline.Read.All or Pipeline.ReadWrite.All. (`paths["/v1/deploymentPipelines"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/deployment-pipelines/list-deployment-pipelines

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/deploymentPipelines`, with an optional `continuationToken` query parameter for retrieving the next page of results.
Response 200 OK returns a `DeploymentPipelines` object: `value` (array of `DeploymentPipeline`, each with `id`, `displayName`, `description`), plus `continuationToken` and `continuationUri` for paging when more records remain.
429 Too Many Requests: the service rate limit was exceeded; the server returns a `Retry-After` header indicating, in seconds, how long the client must wait before sending additional requests.
Sample response returns pipelines the caller can access, each with `id`, `displayName`, and `description` — no per-pipeline stage or tenant-wide detail is included in the list response.
