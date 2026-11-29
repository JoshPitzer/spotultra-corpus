---
plane: Fabric
spotultra_id: "356"
operation_id: OneLakeDataAccessSecurity_CreateOrUpdateDataAccessRoles
capability: user-access/item-data-access-roles/create-or-update
method: PUT
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 356 — OneLakeDataAccessSecurity_CreateOrUpdateDataAccessRoles

## Spec source

`tools/sources/authoring/user-access/actions/item-data-access-roles.json` — the operation located by `"x-spotultra-spotultra-id": "356"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/item-data-access-roles.json` (spec record)

Creates or updates data access roles in OneLake. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles"]["put"].summary`)
This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}"]["delete"].description`)
Required Delegated Scopes: OneLake.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles"]["put"].description`)
URI parameters: `workspaceId` (path, required, uuid); `itemId` (path, required, uuid) — the item to put the roles on; `dryRun` (query, optional, boolean) — "True - The API call will trigger a dry run and no roles will be changed. False - Will not trigger a dry run and roles will be updated." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles"]["put"].parameters[2].description`)
Request body (`CreateOrUpdateDataAccessRolesRequest`): `value` — an array of `DataAccessRole` objects (full role objects including a server-assigned `id`). The description states: "Calling this API updates role definitions and creates, updates, or deletes roles to match the provided payload" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles"]["put"].parameters[3].description`) — meaning the submitted array replaces the item's whole set of roles, not just the roles named in it.

### https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-data-access-security/create-or-update-data-access-roles

No "Permissions" section is stated for this operation.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PUT https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles`, with optional query parameter `dryRun`.
Request headers `If-Match` / `If-None-Match` are optional ETag-based concurrency controls.
This is the bulk counterpart to Create Or Update Single Data Access Role, which takes one `DataAccessRoleBase` object (no id) rather than an array.
Responses: 200 OK carrying an `Etag` header; no response body schema is defined for the success response.
Error codes: ItemNotFound; PreconditionFailed (current ETag doesn't match `If-Match`); 429 Too Many Requests with `Retry-After`.
A `PUT` to `/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles` sends a body whose `value` array (not itself required by the contract) holds role objects: required `name` and `decisionRules` (each rule requiring `permission` and optionally carrying `effect`, `constraints.columns` and `constraints.rows`), plus optional `kind`, `members.fabricItemMembers`, `members.microsoftEntraMembers` and `id` (uuid); a 200 response carries an `ETag` header.

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/onelake/security/data-access-control-model.md

Workspace roles are the first security boundary for OneLake data, and a data access role grants its members access to tables and folders inside one item. ReadWrite in a role takes effect only for users who already hold Read on the item, so a role does not by itself give access to the item.

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/fundamentals/share-items.md

Besides workspace roles, item-level permissions are granted by sharing the item or by granting direct access, both described as steps in the Fabric portal (Share, Manage permissions, Direct access).

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles"].put in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[value].items.members[members.microsoftEntraMembers].items.members[-objectType]`
