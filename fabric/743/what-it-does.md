---
plane: Fabric
spotultra_id: "743"
operation_id: Items_DeleteShare
capability: shares/share/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/shares/{shareId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 743 — Items_DeleteShare

## Operation

DELETE `/v1/workspaces/{workspaceId}/shares/{shareId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deletes a Share item from a workspace.

## What it returns or changes

Removes the share. A 200 response has no body. An unknown share returns `ItemNotFound`.

## Who can call it and at what scope

Scoped to one share in one workspace. The caller needs write permission on the share. Delegated scope: Item.ReadWrite.All. Supported identities: user, service principal and managed identity.

## Limitations

The Share item is in Preview. No throttling limit is stated.
