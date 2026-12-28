---
plane: Fabric
spotultra_id: "647"
operation_id: Items_DeleteVariableLibrary
capability: variable-libraries/variable-library/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 647 — Items_DeleteVariableLibrary

## Spec source

`tools/sources/authoring/variable-libraries/actions/variable-library.json` — the operation located by `"x-spotultra-spotultra-id": "647"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/variable-libraries/actions/variable-library.json` (spec record)

Deletes the specified variable library. (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}"]["delete"].summary`)
Permissions: the caller must have *write* permissions for the variable library. (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}"]["delete"].description`)
Required Delegated Scopes: VariableLibrary.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/variablelibrary/items/delete-variable-library

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}`, with an optional query parameter form `?hardDelete={hardDelete}`.
URI parameters: `workspaceId` and `variableLibraryId` (both required path parameters) identify the workspace and the VariableLibrary; `hardDelete` (optional boolean query parameter) picks the deletion mode — `true` removes the item permanently with no way to recover it, while `false` or leaving it out soft-deletes the item when its item type supports soft deletion.
Responses: 200 OK — request completed successfully, with no body; 429 Too Many Requests — the service rate limit was exceeded, with a `Retry-After` header indicating how long to wait before retrying; other status codes return common error codes: ItemNotFound (the requested item was not found), InsufficientWorkspaceRole (user doesn't have sufficient workspace role), FeatureNotAvailable (the soft deletion feature may not be available), UnsupportedItemType (the soft deletion feature may not be supported by the requested item type), TenantSwitchDisabled (the soft deletion feature may be disabled by the tenant admin), InvalidTargetItemStateForSoftDeletion (the item is in an invalid state for soft deletion), and InvalidParentItemStateForSoftDeletion (the item's parent item is not in Active state).
The documented examples cover a `DELETE /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}` request without the optional boolean `hardDelete` query parameter (soft delete by default) and one with `hardDelete` set to true (hard delete), and both return status code 200 with no body.

## Service behaviour

On 2026-12-28 (UTC), in a development tenant, a variable library was deleted with the default soft deletion. Another one deleted so was listed by Fabric 725 with the time its retention ends. The first was recovered with Fabric 729 under the same ID, and its definition was the same as before. A library deleted permanently was not listed.
