---
plane: PowerBI
spotultra_id: "267"
operation_id: Pipelines_DeletePipelineUser
capability: user-access/pipeline-access/remove
method: DELETE
path: /v1.0/myorg/pipelines/{pipelineId}/users/{identifier}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 267 — Pipelines_DeletePipelineUser

## Spec source

`tools/sources/authoring/user-access/actions/pipeline-access.json` — the operation located by `"x-spotultra-spotultra-id": "267"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/pipeline-access.json` (spec record)

Removes user permissions from the specified deployment pipeline. (`paths["/v1.0/myorg/pipelines/{pipelineId}/users/{identifier}"]["delete"].summary`)
Required Scope: Pipeline.ReadWrite.All. (`paths["/v1.0/myorg/pipelines/{pipelineId}/users/{identifier}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/pipelines/delete-pipeline-user

URI: `DELETE https://api.powerbi.com/v1.0/myorg/pipelines/{pipelineId}/users/{identifier}`.
URI parameters: `pipelineId` (path, required, uuid) — the deployment pipeline ID; `identifier` (path, required, string) — to delete a user's pipeline permissions, provide the user principal name (UPN); to delete a service principal's or security group's pipeline permissions, provide the Object ID of the service principal or security group.
Response: 200 OK, no response body.
Sample requests show removing access for a Group (by object ID), a service principal (by object ID), and a User (by UPN) through the `{identifier}` path segment, each returning status code 200.
