---
plane: Fabric
spotultra_id: "358"
operation_id: OneLakeDataAccessSecurity_GetDataAccessRole
capability: user-access/item-data-access-roles/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}?preview=true
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 358 — OneLakeDataAccessSecurity_GetDataAccessRole

## Spec source

`tools/sources/authoring/user-access/actions/item-data-access-roles.json` — the operation located by `"x-spotultra-spotultra-id": "358"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/item-data-access-roles.json` (spec record)

Returns data access role details for the given role name. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}"]["get"].summary`)
This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}"]["delete"].description`)
"When calling this API, callers must specify `true` as the value for the query parameter `preview`." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}"]["get"].description`)
Permissions: The caller must have *member* or higher role on the workspace. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}"]["get"].description`)
Required Delegated Scopes: OneLake.Read.All or OneLake.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-data-access-security/get-data-access-role

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}`.
URI parameters, all required and all in the path: `workspaceId` (uuid); `itemId` (uuid), the item whose role is read; `roleName` (string), naming the role to return.
Request headers `If-Match` / `If-None-Match` are optional ETag-based concurrency controls.
Response type `DataAccessRoleBase` (200 OK, with an `ETag` header): `name`, `kind` (only `Policy` supported), `decisionRules` (array), `members` (Fabric item members and Microsoft Entra ID members) — the same base role shape used as the request body for Create Or Update Single Data Access Role, returned here without an id.
The 200 response holds `decisionRules`, each rule carrying `permission` scopes (an `attributeName`, for which the contract lists `Path` and `Action`, and an `attributeValueIncludedIn` string array) and, optionally, `constraints.columns` and `constraints.rows`; the response's `members` can include `fabricItemMembers` entries (`sourcePath`, `itemAccess`) and `microsoftEntraMembers` entries (`tenantId` and `objectId`, both uuid strings).
Error codes: ItemNotFound; RoleNotFound (the specified role was not found); PreconditionFailed (current ETag doesn't match `If-Match`); 429 Too Many Requests with `Retry-After`.

## Service behaviour

Observed in a development tenant on 2026-11-22, not documented by Microsoft. A request for a role name the item does not hold is answered `404` with the top-level `errorCode` `EntityNotFound` and `moreDetails[].errorCode` `OneSecurityRoleNotFound` ("The specified role was not found."). The documentation names this case `RoleNotFound`. A request naming an item that does not exist is answered `404` with the same top-level `EntityNotFound` and no `moreDetails`. The contract therefore declares a `404` variant of kind `absent` whose `error_codes` are the documented `RoleNotFound` and the observed `OneSecurityRoleNotFound`, never `EntityNotFound`, so a missing item is not taken for a missing role. Only write preconditions that read this operation use the variant (`fabric/355`): it lets the create case of a create-or-update be sent without `If-Match`. A plain call for a missing role is still an error.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[members.microsoftEntraMembers].items.members[-objectType]`
