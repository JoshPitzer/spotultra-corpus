---
plane: PowerBI
spotultra_id: "265"
operation_id: Pipelines_GetPipelineUsers
capability: user-access/pipeline-access/list
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/users
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 265 — Pipelines_GetPipelineUsers

## Spec source

`tools/sources/authoring/user-access/actions/pipeline-access.json` — the operation located by `"x-spotultra-spotultra-id": "265"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/pipeline-access.json` (spec record)

Returns a list of users that have access to the specified deployment pipeline. (`paths["/v1.0/myorg/pipelines/{pipelineId}/users"]["get"].summary`)
Required Scope: Pipeline.ReadWrite.All or Pipeline.Read.All. (`paths["/v1.0/myorg/pipelines/{pipelineId}/users"]["get"].description`)
Each `PipelineUser` has `identifier` (for principal type `User`, the UPN; otherwise the object ID of the principal), `accessRight` (`PipelineUserAccessRight`, currently only `Admin` — "Grants administrator rights to a deployment pipeline" (`definitions["PipelineUser"].properties.accessRight["x-ms-enum"].values[0].description`)), and `principalType` (`None`, `User`, `Group`, or `App`).

### https://learn.microsoft.com/en-us/rest/api/power-bi/pipelines/get-pipeline-users

URI: `GET https://api.powerbi.com/v1.0/myorg/pipelines/{pipelineId}/users`.
URI parameter: `pipelineId` (path, required, uuid) — the deployment pipeline ID.
Response 200 OK returns `PipelineUsers`, an OData response wrapper with `@odata.context` and a `value` array of `PipelineUser` entries.
The sample response mixes principal types in one `value` array: each `PipelineUser` entry carries `identifier` (a UPN for a User, otherwise an object ID) and `principalType` (None, User, Group, or App, where App is a service principal), both always present, plus `accessRight`, whose only contract-defined value is Admin.
