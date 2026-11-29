---
plane: PowerBI
spotultra_id: "48"
operation_id: Pipelines_DeleteUserAsAdmin
capability: user-access/pipeline-access/remove
method: DELETE
path: /v1.0/myorg/admin/pipelines/{pipelineId}/users/{identifier}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 48 — Pipelines_DeleteUserAsAdmin

## Spec source

`tools/sources/authoring/user-access/actions/pipeline-access.json` — the operation located by `"x-spotultra-spotultra-id": "48"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/pipeline-access.json` (spec record)

Removes user permissions from a specified deployment pipeline. (`paths["/v1.0/myorg/admin/pipelines/{pipelineId}/users/{identifier}"]["delete"].summary`)
Permissions: the user must have administrator rights. (`paths["/v1.0/myorg/admin/pipelines/{pipelineId}/users/{identifier}"]["delete"].description`)
Required Scope: Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/pipelines/{pipelineId}/users/{identifier}"]["delete"].description`)
Limitations: Maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/pipelines/{pipelineId}/users/{identifier}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/pipelines-delete-user-as-admin

URI: `DELETE https://api.powerbi.com/v1.0/myorg/admin/pipelines/{pipelineId}/users/{identifier}`.
URI parameters: `pipelineId` (path, required, uuid) — the deployment pipeline ID; `identifier` (path, required, string) — for principal type `User`, provide the user principal name (UPN); otherwise, provide the Object ID of the principal.
Response: 200 OK, no response body.
Sample requests show removing access with `identifier` set to the principal's object ID, or to the user principal name when the principal is a user, each targeting the admin path `.../admin/pipelines/{pipelineId}/users/{identifier}` and returning status code 200.
