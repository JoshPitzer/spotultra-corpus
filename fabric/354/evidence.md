---
plane: Fabric
spotultra_id: "354"
operation_id: OneLakeDataAccessSecurity_ListDataAccessRoles
capability: user-access/item-data-access-roles/list
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 354 — OneLakeDataAccessSecurity_ListDataAccessRoles

## Spec source

`tools/sources/authoring/user-access/actions/item-data-access-roles.json` — the operation located by `"x-spotultra-spotultra-id": "354"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/item-data-access-roles.json` (spec record)

Returns a list of OneLake roles. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles"]["get"].summary`)
This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}"]["delete"].description`)
Required Delegated Scopes: OneLake.Read.All or OneLake.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-data-access-security/list-data-access-roles

No "Permissions" section is stated for this operation.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles`, with optional query parameter `continuationToken` to retrieve the next page of results.
URI parameters: `workspaceId` (path, required, uuid) identifies the workspace; `itemId` (path, required, uuid) identifies the Fabric item on which the roles are put; `continuationToken` (query, optional).
Response type `DataAccessRoles`: `value` (array of `DataAccessRoleListItem`), `continuationToken`, `continuationUri` (both removed from the response once there are no more records).
`DataAccessRoleListItem` fields: `id` (unique id of the role), `name`, `kind` (currently only `Policy` is supported), `decisionRules` (array of permission rules), `eTag` (used for concurrency control), `members` (the role's Fabric item members and Microsoft Entra ID members).
A `decisionRule` carries an `effect` (currently only `Permit`), a `permission` array of `PermissionScope` objects (`Path` and `Action` attributes defining what location and what action are granted), and optional `constraints` (row-level and column-level restrictions on named tables).
The 200 response's `value` entries each carry a `name` and `decisionRules` whose `permission` scopes pair an `attributeName` (`Path` or `Action`) with an `attributeValueIncludedIn` array, and may carry `members.fabricItemMembers` entries holding a `sourcePath` string and an `itemAccess` array.
Response headers include `Etag` on the 200 response.
Error codes: ItemNotFound (the server cannot find the requested item); 429 Too Many Requests returns a `Retry-After` header indicating how long to wait before retrying.

## Service behaviour

Microsoft documents each listed role's concurrency member as `eTag`. The service writes it `etag`, with the quotes part of the value (observed in a development tenant on 2026-11-21). The contract keeps the documented name and lists `etag` in its `aliases`.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[members.microsoftEntraMembers].items.members[-objectType]`
