---
plane: Fabric
spotultra_id: "648"
operation_id: Items_GetVariableLibrary
capability: variable-libraries/variable-library/get
method: GET
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 648 — Items_GetVariableLibrary

## Operation

GET `/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of one specific, already-identified variable library item in a Fabric workspace. A variable library is a Fabric item that holds a set of variables and one or more named "value sets" of values for those variables, used so that the same variable names can resolve to different values in different contexts (for example, different stages of a deployment pipeline). This call retrieves the library's item-level properties — its identity, display name, description, and which value set is currently active — not the variables or value-set contents themselves.

The caller identifies the library by its workspace ID and variable library ID, both supplied as path parameters. There are no other parameters and no request body; the call reads a single item and does not enumerate or search across libraries.

## What it returns or changes

The response is a `VariableLibrary` object. It can carry the item's `id`, `displayName`, `description`, item `type`, `workspaceId`, `folderId`, applied `tags`, `defaultIdentity`, and `sensitivityLabel`, plus a `properties` object containing `activeValueSetName` — the name of the value set that is currently active for this library. A variable library always has exactly one active value set at a time, and this call is how that current selection is surfaced. Nothing in the tenant or workspace is changed by this call.

## Who can call it and at what scope

The result is scoped to the single variable library named in the request, not tenant-wide: it is not a list or search across a workspace or tenant. The caller must have *read* permissions for the variable library, and must hold the `VariableLibrary.Read.All`, `VariableLibrary.ReadWrite.All`, `Item.Read.All`, or `Item.ReadWrite.All` delegated scope. Both user identities and service principals or managed identities are supported.

## Limitations

A `429 Too Many Requests` response returns a `Retry-After` header indicating how long to wait before retrying. Common error code on other status codes: `ItemNotFound` — the requested item was not found. No pagination applies, since the call returns a single item. No preview/beta flags or plan restrictions are stated.
