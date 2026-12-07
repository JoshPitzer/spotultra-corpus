---
plane: Fabric
spotultra_id: "265"
operation_id: Items_Publish_Environment_(beta)
capability: spark/environment/publish
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 265 — Items_Publish_Environment_(beta)

## Spec source

`tools/sources/authoring/spark/actions/environment.json` — the operation located by `"x-spotultra-spotultra-id": "265"` on the Fabric plane. This spec entry's `operationId` is literally `Items_Publish_Environment_(beta)`, its full path is `/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=true`, its response set contains only `200` (no `202 Accepted`), and it carries no `x-ms-fabric-sdk-long-running-operation` flag. Its required `beta` query parameter carries `x-ms-deprecation` metadata: `defaultChangeDate: 2026-08-31`, `currentDefault: true`, `newDefault: false`.

## Documentation sources

### `tools/sources/authoring/spark/actions/environment.json` (spec record)

Trigger an environment publish operation. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=true"]["post"].summary`)
Deprecation Notice: a new query parameter `beta` has been introduced to facilitate this transition. The `beta` query parameter currently defaults to `true`. Set the value of the `beta` query parameter to `false` to use the stable Release version of this API. Starting March 31, 2027, the default value for `beta` will change to `false`. The following incompatible change was introduced in the Release version: "Response is following long running operations (LRO) pattern and HTTP response code 202 may be returned." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=true"]["post"].description`)
Permissions: write permission for the environment item. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=true"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All or Environment.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=true"]["post"].description`)
Responses: `200 OK` returns `EnvironmentProperties` — "Publish operation request has been submitted successfully." (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=true"]["post"].responses["200"].description`) There is no `202 Accepted` response documented for this beta contract.

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/items/publish-environment(beta)

Note: this API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. This beta API will be deprecated on March 31, 2027, and replaced by a stable version. The new version introduces breaking changes and is not backward compatible. When calling this API, callers must specify `true` as the value for the query parameter `beta` (`preview` query parameter has been replaced by `beta`. For backward compatibility, `preview` is still supported and behaves the same as `beta`).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta={beta}`.
`beta` (query, required, boolean): set to `true` to use the beta version described on this page, or to `false` to use the Release version. Starting March 31, 2027, the default value for `beta` will change to `false`.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `InvalidEnvironmentPublish` — Environment publish operation for version <GUID of the failed publish operation> failed due to error: Code = EnvironmentAnotherOngoingPublishProcess.
The `200` response body holds a `publishDetails` object with optional `state` (string: Cancelled, Cancelling, Failed, Running, Success or Waiting), `targetVersion` (uuid string), `startTime` and `endTime` (date-time strings), and `componentPublishInfo` whose `sparkLibraries.state` and `sparkSettings.state` take the same state values.

## Upstream change

The spec copy was brought to `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=true"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

The contract did not change; only the spec text did.

## Deprecation

The operation's description in the Fabric REST API specification (environment/swagger.json paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=true"].post, commit 3f8600f9, 2026-11-10) says this beta API will be deprecated on March 31, 2027 and replaced by a stable version; the corpus snapshot of August 2026 gave August 31, 2026. The released version is fabric/264 (Released twin at the same method and path; the deprecation notice links the released page.). Read again on 2026-12-06 at commit e2ebfafd (2026-12-01): the description still gives March 31, 2027 and links the same stable version.

- https://github.com/microsoft/fabric-rest-api-specs/blob/3f8600f9cbe3105b91015db31a6cd96915eeebd4/environment/swagger.json
- https://github.com/microsoft/fabric-rest-api-specs/blob/e2ebfafd2650b41017d85e5dbfa5cf15af96efd6/environment/swagger.json
