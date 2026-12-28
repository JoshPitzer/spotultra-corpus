---
plane: Fabric
spotultra_id: "647"
operation_id: Items_DeleteVariableLibrary
capability: variable-libraries/variable-library/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 647 — Items_DeleteVariableLibrary

## Operation

DELETE `/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation deletes the specified variable library item from a workspace. By default the deletion is a soft delete: the library is removed from active use but can be recovered until its retention ends (`fabric/725` lists when, `fabric/729` recovers it), unless the tenant admin has turned soft deletion off. Setting the `hardDelete` query parameter to `true` instead permanently deletes the library, with no possibility of recovery.

## What it returns or changes

This is a write operation that removes a variable library from the workspace's contents. A successful call returns 200 OK with no response body; there is nothing further to read back. The `hardDelete` parameter is the one notable optional input: leaving it unset or `false` performs a recoverable soft delete, while setting it to `true` performs an unrecoverable permanent delete.

## Who can call it and at what scope

The effect is scoped to the single variable library named in the path, within the workspace named in the path — not tenant-wide. The caller must have *write* permissions for that variable library. The required delegated scope is VariableLibrary.ReadWrite.All or Item.ReadWrite.All. The operation supports user identities as well as service principal and managed identities.

## Limitations

The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header indicating how long to wait before retrying. Soft deletion depends on the feature being available and on it not being disabled by the tenant admin; errors returned include ItemNotFound, InsufficientWorkspaceRole, FeatureNotAvailable, UnsupportedItemType, TenantSwitchDisabled, InvalidTargetItemStateForSoftDeletion, and InvalidParentItemStateForSoftDeletion.
