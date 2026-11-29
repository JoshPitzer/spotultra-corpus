---
plane: Fabric
spotultra_id: "246"
operation_id: Items_GetEnvironment
capability: spark/environment/get
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 246 — Items_GetEnvironment

## Spec source

`tools/sources/authoring/spark/actions/environment.json` — the operation located by `"x-spotultra-spotultra-id": "246"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/environment.json` (spec record)

Returns properties of the specified environment. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the environment. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}"]["get"].description`)
Required Delegated Scopes: Environment.Read.All or Item.Read.All or Environment.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/items/get-environment

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/environments/{environmentId}`.
Path parameters: `workspaceId` (the workspace ID), `environmentId` (the environment ID).
Response `200 OK` returns an `Environment` object, containing `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and `properties.publishDetails` (`state`, `targetVersion`, `startTime`, `endTime`, `componentPublishInfo` with `sparkLibraries` and `sparkSettings` states).
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `UnknownError` — An error occurred.

## Upstream change

The spec copy was brought to `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
