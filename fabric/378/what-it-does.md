---
plane: Fabric
spotultra_id: "378"
operation_id: OneLakeShortcuts_CreateShortcut
capability: onelake/shortcuts/create
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 378 — OneLakeShortcuts_CreateShortcut

## Operation

POST `/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new OneLake shortcut inside one specific Fabric item, or, when a shortcut already exists at the same name and path, updates it instead. A shortcut is a reference stored inside the item that points at data held somewhere else — another internal OneLake location or an external system — without copying that data into the item.

The caller supplies the shortcut's name, the full path within the item where it should appear (under "Files" or "Tables"), and a target that names exactly one destination, chosen from ADLS Gen2, Amazon S3, Azure Blob Storage, Dataverse, Google Cloud Storage, OneDrive/SharePoint, OneLake, or S3-compatible storage. What happens when a shortcut with that same name and path already exists is controlled by the `shortcutConflictPolicy` parameter, described below.

Because this single-shortcut create can also update an existing shortcut under the right conflict policy, it is the operation to use both for adding a brand-new shortcut and for repointing or overwriting one that is already there — one shortcut at a time.

## What it returns or changes

On success, the operation changes tenant state by adding (or overwriting) exactly one shortcut in the named item, and returns the resulting `Shortcut` object — its `name`, `path`, `target`, and, where applicable, `transform` — along with a `Location` header pointing at the created or updated shortcut's URL. A `201 Created` response means a new shortcut was made; a `200 OK` response means an existing shortcut was updated.

The optional `shortcutConflictPolicy` query parameter governs what happens on a name/path collision: `Abort` (the default) cancels the creation; `GenerateUniqueName` creates the shortcut anyway under a new, unique name; `CreateOrOverwrite` overwrites the existing shortcut, or creates it if none exists; `OverwriteOnly` overwrites only if an existing shortcut is present. Nothing checks for an existing shortcut before the request is sent: left unset, the policy is `Abort`, so creating a shortcut whose name and path already exist is cancelled at the write. To replace it or keep both, the caller sets `CreateOrOverwrite`, `OverwriteOnly` or `GenerateUniqueName`.

## Who can call it and at what scope

The effect is scoped to the single Fabric item named by `workspaceId` and `itemId` — not tenant-wide. The caller needs the delegated scope `OneLake.ReadWrite.All`. Both user identities and service principal/managed identities are supported.

## Limitations

A 429 response signals the service rate limit was exceeded and includes a `Retry-After` header. Documented shortcut-related ceilings: up to 100,000 shortcuts per Fabric item, up to 10 shortcuts per single OneLake path, and a maximum of 5 direct shortcut-to-shortcut links. Shortcut names, parent paths, and target paths can't contain "%" or "+" characters, and non-Latin characters aren't supported.
