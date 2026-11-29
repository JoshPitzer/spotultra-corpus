---
plane: PowerBI
spotultra_id: "47"
operation_id: Pipelines_UpdateUserAsAdmin
capability: user-access/pipeline-access/grant
method: POST
path: /v1.0/myorg/admin/pipelines/{pipelineId}/users
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 47 — Pipelines_UpdateUserAsAdmin

## Spec source

`tools/sources/authoring/user-access/actions/pipeline-access.json` — the operation located by `"x-spotultra-spotultra-id": "47"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/pipeline-access.json` (spec record)

Grants user permissions to a specified deployment pipeline. (`paths["/v1.0/myorg/admin/pipelines/{pipelineId}/users"]["post"].summary`)
Permissions: the user must have administrator rights. (`paths["/v1.0/myorg/admin/pipelines/{pipelineId}/users"]["post"].description`)
Required Scope: Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/pipelines/{pipelineId}/users"]["post"].description`)
Limitations: Maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/pipelines/{pipelineId}/users"]["post"].description`)
Request body (`PipelineUser`): `identifier` (required — for principal type `User`, the UPN; otherwise the object ID of the principal), `principalType` (required — `None`, `User`, `Group`, or `App`), `accessRight` (optional — `PipelineUserAccessRight`, currently only `Admin`, "Grants administrator rights to a deployment pipeline" (`definitions["PipelineUser"].properties.accessRight["x-ms-enum"].values[0].description`)).

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/pipelines-update-user-as-admin

URI: `POST https://api.powerbi.com/v1.0/myorg/admin/pipelines/{pipelineId}/users`.
URI parameter: `pipelineId` (path, required, uuid) — the deployment pipeline ID.
Response: 200 OK, no response body.
Sample requests show `POST` bodies with the required `identifier` (string) and `principalType` (one of `None`, `User`, `Group`, `App`) and the optional `accessRight` (only allowed value `Admin`), each targeting the admin path `.../admin/pipelines/{pipelineId}/users`.
