---
plane: Fabric
spotultra_id: "254"
operation_id: Items_CancelPublishEnvironment
capability: spark/environment/cancel-publish
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/cancelPublish
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 254 — Items_CancelPublishEnvironment

## Spec source

`tools/sources/authoring/spark/actions/environment.json` — the operation located by `"x-spotultra-spotultra-id": "254"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/environment.json` (spec record)

Trigger an environment publish cancellation. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/cancelPublish"]["post"].summary`)
Permissions: write permission for the environment item. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/cancelPublish"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All or Environment.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/cancelPublish"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/items/cancel-publish-environment

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/cancelPublish`.
Path parameters: `workspaceId`, `environmentId`. No request body.
Response `200 OK` returns an `EnvironmentProperties` object.
The `200 OK` response body holds a `publishDetails` object with optional `state` (string: Cancelled, Cancelling, Failed, Running, Success or Waiting), `targetVersion` (uuid string), `startTime` and `endTime` (date-time strings), and `componentPublishInfo` whose `sparkLibraries.state` and `sparkSettings.state` take the same state values.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `InvalidEnvironmentCancel` — Environment cancel operation for version <GUID of the failed publish cancellation> failed due to error: Code = EnvironmentUpsupportedStateForCancel.
