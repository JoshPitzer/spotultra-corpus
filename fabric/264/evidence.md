---
plane: Fabric
spotultra_id: "264"
operation_id: Items_PublishEnvironment
capability: spark/environment/publish
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=false
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 264 — Items_PublishEnvironment

## Spec source

`tools/sources/authoring/spark/actions/environment.json` — the operation located by `"x-spotultra-spotultra-id": "264"` on the Fabric plane. The spec marks this operation `"x-ms-fabric-sdk-long-running-operation": true` and its `beta` query parameter is required with `x-ms-deprecation` metadata: `defaultChangeDate: 2026-08-31`, `currentDefault: true`, `newDefault: false`.

## Documentation sources

### `tools/sources/authoring/spark/actions/environment.json` (spec record)

Trigger an environment publish operation. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=false"]["post"].summary`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=false"]["post"].description`)
Permissions: write permission for the environment item. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=false"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All or Environment.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=false"]["post"].description`)
`200 OK`: "Publish operation request has been submitted successfully." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=false"]["post"].responses["200"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/items/publish-environment

Note: `beta=false` is a mandatory query value here. March 31, 2027 is the date set for deprecating the beta variant that this release replaces.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta={beta}`.
`beta` (query, required, boolean): specifies which version of the API to use. Set to `false` to use the release version.
Responses: `200 OK` returns `EnvironmentProperties`. `202 Accepted`: the publish runs in the background and is tracked through the `Location`, `x-ms-operation-id` and `Retry-After` headers. From March 31, 2027, `beta=false` becomes the default, and a `beta=false` call gets the GA contract in this response.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `InvalidEnvironmentPublish` — Environment publish operation for version <GUID of the failed publish operation> failed due to error: Code = EnvironmentAnotherOngoingPublishProcess.
The `200` response body holds a `publishDetails` object with optional `state` (string: Cancelled, Cancelling, Failed, Running, Success or Waiting), `targetVersion` (uuid string), `startTime` and `endTime` (date-time strings), and `componentPublishInfo` whose `sparkLibraries.state` and `sparkSettings.state` take the same state values.
