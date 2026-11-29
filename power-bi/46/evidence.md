---
plane: PowerBI
spotultra_id: "46"
operation_id: Pipelines_GetPipelineUsersAsAdmin
capability: user-access/pipeline-access/list
method: GET
path: /v1.0/myorg/admin/pipelines/{pipelineId}/users
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 46 — Pipelines_GetPipelineUsersAsAdmin

## Spec source

`tools/sources/authoring/user-access/actions/pipeline-access.json` — the operation located by `"x-spotultra-spotultra-id": "46"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/pipeline-access.json` (spec record)

Returns a list of users that have access to a specified deployment pipeline. (`paths["/v1.0/myorg/admin/pipelines/{pipelineId}/users"]["get"].summary`)
Permissions: the user must have administrator rights or authenticate using a service principal. (`paths["/v1.0/myorg/admin/pipelines/{pipelineId}/users"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/pipelines/{pipelineId}/users"]["get"].description`)
Limitations: Maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/pipelines/{pipelineId}/users"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/pipelines-get-pipeline-users-as-admin

URI: `GET https://api.powerbi.com/v1.0/myorg/admin/pipelines/{pipelineId}/users`.
URI parameter: `pipelineId` (path, required, uuid) — the deployment pipeline ID.
Response 200 OK returns `PipelineUsers`, an OData wrapper with a `value` array of `PipelineUser` entries, each with `identifier`, `accessRight` (`PipelineUserAccessRight`, currently only `Admin`), and `principalType` (`None`, `User`, `Group`, or `App`).
Sample response lists `PipelineUser` entries in `value`, each with the always-present `identifier` (string) and `principalType` (currently `None`, `User`, `Group` or `App`) and the optional `accessRight` (currently only `Admin`).
