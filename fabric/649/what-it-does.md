---
plane: Fabric
spotultra_id: "649"
operation_id: Items_UpdateVariableLibrary
capability: variable-libraries/variable-library/update
method: PATCH
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 649 — Items_UpdateVariableLibrary

## Operation

PATCH `/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the item-level properties of one specific, already-identified variable library in a Fabric workspace. A variable library is a Fabric item that holds a set of variables and one or more named "value sets" of values for those variables, so the same variable names can resolve to different values in different contexts, such as different stages of a deployment pipeline. This call changes the library's own display name, description, and/or which value set is currently active — it does not touch the variables or value-set contents defined inside the library.

The caller identifies the library by its workspace ID and variable library ID as path parameters, and supplies a request body containing the fields to change. Any field left out of the body is left unchanged. There is always exactly one active value set on a variable library at a time; setting `properties.activeValueSetName` in this request switches which named value set is the active one.

## What it returns or changes

The request body can set `displayName` (subject to the item-type naming rules), `description` (maximum 256 characters), and `properties.activeValueSetName` (which value set becomes active). On success, the operation changes those properties on the variable library item in the workspace and returns the resulting `VariableLibrary` object, which can carry `id`, `displayName`, `description`, item `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and the updated `properties.activeValueSetName`.

## Who can call it and at what scope

The effect is scoped to the single variable library named in the request, not tenant-wide: it changes one identified item's properties in one workspace, not multiple libraries or workspace-wide settings. The caller must have *read and write* permissions for the variable library, and must hold the `VariableLibrary.ReadWrite.All` or `Item.ReadWrite.All` delegated scope. Both user identities and service principals or managed identities are supported.

## Limitations

The description field is limited to a maximum of 256 characters, and the display name must follow the naming rules for the item type. A `429 Too Many Requests` response returns a `Retry-After` header indicating how long to wait before retrying. Common error codes on other status codes: `ItemNotFound` — the requested item was not found; `InvalidRequest` — invalid update request. No preview/beta flags or plan restrictions are stated.
