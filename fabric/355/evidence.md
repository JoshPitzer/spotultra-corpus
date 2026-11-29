---
plane: Fabric
spotultra_id: "355"
operation_id: OneLakeDataAccessSecurity_CreateOrUpdateSingleDataAccessRole
capability: user-access/item-data-access-roles/create-or-update-single
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles?preview=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 355 — OneLakeDataAccessSecurity_CreateOrUpdateSingleDataAccessRole

## Spec source

`tools/sources/authoring/user-access/actions/item-data-access-roles.json` — the operation located by `"x-spotultra-spotultra-id": "355"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/item-data-access-roles.json` (spec record)

Creates or updates (upserts) a single data access role. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles"]["post"].summary`)
This API is part of a Preview release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}"]["delete"].description`)
"When calling this API, callers must specify `true` as the value for the query parameter `preview`." (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles"]["post"].description`)
Permissions: The caller must have *member* or higher role on the workspace. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles"]["post"].description`)
Required Delegated Scopes: OneLake.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles"]["post"].description`)
URI parameters: `workspaceId` (path, required, uuid); `itemId` (path, required, uuid) — the item to create or update the role on; `dataAccessRoleConflictPolicy` (query, optional) — `Overwrite` ("Create a new role or overwrite existing role with the provided definition" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles"]["post"].parameters[2]["x-ms-enum"].values[0].description`)) or `Abort` ("Abort the operation when there is a conflict with an existing role" (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles"]["post"].parameters[2]["x-ms-enum"].values[1].description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-data-access-security/create-or-update-single-data-access-role

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles`, with optional query parameter `dataAccessRoleConflictPolicy`.
Request headers `If-Match` / `If-None-Match` are optional ETag-based concurrency controls.
Request body (`DataAccessRoleBase`, no id): `name` (required), `decisionRules` (required array), `kind` (optional, only `Policy` supported), `members` (optional in `DataAccessRoleBase`, but required by this operation's spec copy and contract, as the section below records).
This request schema is a single role definition without an id — distinct from the bulk request body used by Create Or Update Data Access Roles, which takes an array of roles.
Responses: 200 OK or 201 Created, both carrying `ETag` and `Location` headers pointing at the created/updated role resource; no response body schema is defined for either success status.
Error codes: ItemNotFound; PreconditionFailed (current ETag doesn't match `If-Match`); Conflict (conflicting role assignments when `dataAccessRoleConflictPolicy` is `Abort`); 429 Too Many Requests with `Retry-After`.
A `POST` to `/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles` sends a single role object (required `name`, `decisionRules` and `members`, where `members` must be sent even if it is empty; optional `kind`) with the optional `dataAccessRoleConflictPolicy` query parameter (`Abort` or `Overwrite`); a 200 response carries an `ETag` and a `Location` header pointing to `.../dataAccessRoles/{roleName}`.

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/onelake/security/data-access-control-model.md

Workspace roles are the first security boundary for OneLake data, and a data access role grants its members access to tables and folders inside one item. ReadWrite in a role takes effect only for users who already hold Read on the item, so a role does not by itself give access to the item.

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/fundamentals/share-items.md

Besides workspace roles, item-level permissions are granted by sharing the item or by granting direct access, both described as steps in the Fabric portal (Share, Manage permissions, Direct access).

## Request body — required members and the role name

### Captured source

The shared `platform.DataAccessRoleBase` is the body's authority. This operation's body composes
it with an operation-specific overlay that requires `members` and constrains `name` with
`^[A-Za-z][A-Za-z0-9]*$`. Every sibling operation that reads the shared base — including the bulk
create-or-update and the role reads — is unaffected.

### Service behaviour

Microsoft refuses a body that omits `members` with `400 PolicyValidationError` — "Required
property 'members' not found" — although the captured schema declares the member optional. It
refuses a name carrying underscores with `400 RequestBodyValidationFailed` — "Role has invalid
name… must start with a letter and should only contain numbers and letters". It refuses a member
path naming an item other than the request's own with `400 RequestBodyValidationFailed` —
"invalid fabricItemPermission sourcePath… different from the artifact in the request".

The first two are stated in the request schema. The third is not a schema constraint: the
captured `sourcePath` pattern admits any `<guid>/<guid>` pair, and the value instruction binds it
to the request's own workspace and item.

### Boundary

No 200 or 201 response body schema is declared. Microsoft returns a nonempty body on the 201, but
its complete shape is not established, and a body's presence is not authority for its members,
so both response variants are as captured. Nothing here states the behaviour of the `Overwrite`
conflict policy, the 200 update-existing variant, the row and column constraints, or
`members.microsoftEntraMembers`. No Entra tenant, object, item or permission assignment is ever
invented.

## Service behaviour: the role's own ETag

The `If-Match` this operation takes is the ETag of the one role it creates or updates, which is the `ETag` header `fabric/358` returns for that role. The collection-level `Etag` of `fabric/354` belongs to the bulk replacement `fabric/356`. Observed in a development tenant on 2026-11-21: an update sent with the list's `Etag` was refused `412` `PreconditionFailed` with `RoleEtagPreconditionFailed` ("The value provided for one of the HTTP headers was not in the correct format."), while the bulk replacement accepted the same value. The contract's `concurrency` therefore reads `fabric/358`, binding `path:workspaceId`, `path:itemId`, and the body's `name` to `path:roleName`. When the role does not exist yet, `fabric/358` answers with its `absent` variant and the create is sent without `If-Match`.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[members.microsoftEntraMembers].items.members[-objectType]`
