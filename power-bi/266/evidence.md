---
plane: PowerBI
spotultra_id: "266"
operation_id: Pipelines_UpdatePipelineUser
capability: user-access/pipeline-access/grant
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/users
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 266 — Pipelines_UpdatePipelineUser

## Spec source

`tools/sources/authoring/user-access/actions/pipeline-access.json` — the operation located by `"x-spotultra-spotultra-id": "266"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/pipeline-access.json` (spec record)

Grants user permissions to the specified deployment pipeline. (`paths["/v1.0/myorg/pipelines/{pipelineId}/users"]["post"].summary`)
Required Scope: Pipeline.ReadWrite.All. (`paths["/v1.0/myorg/pipelines/{pipelineId}/users"]["post"].description`)
Request body (`PipelineUser`): `identifier` (required — for principal type `User`, the UPN; otherwise the object ID of the principal), `principalType` (required — `None`, `User`, `Group`, or `App`), `accessRight` (optional — `PipelineUserAccessRight`, currently only `Admin`, "Grants administrator rights to a deployment pipeline" (`definitions["PipelineUser"].properties.accessRight["x-ms-enum"].values[0].description`)).

### https://learn.microsoft.com/en-us/rest/api/power-bi/pipelines/update-pipeline-user

URI: `POST https://api.powerbi.com/v1.0/myorg/pipelines/{pipelineId}/users`.
URI parameter: `pipelineId` (path, required, uuid) — the deployment pipeline ID.
Response: 200 OK, no response body.
Sample requests show granting `Admin` access to a Group, a service principal (`App`), and a User, each by supplying `identifier`, `accessRight`, and `principalType`.
