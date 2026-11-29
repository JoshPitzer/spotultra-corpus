---
plane: Fabric
spotultra_id: "381"
operation_id: OneLakeShortcuts_GetShortcut
capability: onelake/shortcuts/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/{shortcutPath}/{shortcutName}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 381 — OneLakeShortcuts_GetShortcut

## Operation

GET `/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/{shortcutPath}/{shortcutName}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of exactly one OneLake shortcut in a specific Fabric item, identified by the path where it lives within the item and its name — passed as two separate path segments, `shortcutPath` and `shortcutName`, rather than a single shortcut identifier. It does not scan the item or return any other shortcut; the caller must already know which shortcut's path and name to ask for.

The returned properties describe what the shortcut is and where it points: its name, its path within the item, and its target, meaning the storage location it references (ADLS Gen2, Amazon S3, Azure Blob Storage, Dataverse, an external data share, Google Cloud Storage, OneDrive/SharePoint, OneLake, or S3-compatible storage), plus the connection details for that location where they apply. If the shortcut applies a transform, such as converting CSV data to Delta format, that transform's settings are included too.

## What it returns or changes

The response is a single `Shortcut` object — not a list — with `name`, `path`, `target`, and, where relevant, `transform`. This is a read-only operation; it changes nothing in the tenant.

## Who can call it and at what scope

The result is scoped to the single shortcut named by `shortcutPath` and `shortcutName`, within the single Fabric item named by `workspaceId` and `itemId` — not tenant-wide. The caller needs the delegated scope `OneLake.Read.All` or `OneLake.ReadWrite.All`. Both user identities and service principal/managed identities are supported.

## Limitations

A 429 response signals the service rate limit was exceeded and includes a `Retry-After` header. None otherwise stated.
