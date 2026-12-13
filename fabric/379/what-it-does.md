---
plane: Fabric
spotultra_id: "379"
operation_id: OneLakeShortcuts_CreatesShortcutsInBulk
capability: onelake/shortcuts/bulk-create
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/bulkCreate
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 379 — OneLakeShortcuts_CreatesShortcutsInBulk

## Operation

POST `/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/bulkCreate` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates multiple OneLake shortcuts inside one specific Fabric item in a single request, instead of issuing one create call per shortcut. Each shortcut in the batch is a reference stored inside the item that points at data held somewhere else — an internal OneLake location or an external system — without copying that data.

The caller submits an array of shortcut creation requests, each specifying a name, the full path within the item where the shortcut should appear, a target that names exactly one destination (ADLS Gen2, Amazon S3, Azure Blob Storage, Dataverse, Google Cloud Storage, OneDrive/SharePoint, OneLake, or S3-compatible storage), and optionally a transform to apply (currently `csvToDelta`, converting CSV data into Delta format). A single `shortcutConflictPolicy` applies across the whole batch, governing what happens for any shortcut in the request whose name and path already exist: `Abort` (the default) cancels the creation; `GenerateUniqueName` creates the shortcut under a new, unique name; `CreateOrOverwrite` overwrites the existing shortcut, or creates it if none exists; `OverwriteOnly` overwrites only an existing shortcut. Nothing checks for an existing shortcut before the request is sent, so with the default a shortcut whose name and path already exist is cancelled at the write; to replace it or keep both, the caller sets one of the other values.

This is a preview API and supports long-running operations: because creating many shortcuts can take time, the service can respond immediately that the request was accepted and let the caller track completion separately, rather than blocking until every shortcut in the batch is created.

## What it returns or changes

On success, the operation adds (or, per the conflict policy, overwrites) multiple shortcuts in the named item in one call. Because it is a long-running operation, the immediate response may be `202 Accepted` — meaning creation is in progress — with a `Location` header pointing at the operation's status, a `Retry-After` header, and an `x-ms-operation-id` for tracking. Once the operation completes, the result is a `200 OK` response whose body lists one entry per requested shortcut: the original `name`/`path`, a `status` of `Succeeded` or `Failed`, and either the resulting `Shortcut` details or an error. This means a single call can produce a mix of outcomes — some shortcuts created, others rejected — rather than succeeding or failing as an all-or-nothing unit.

## Who can call it and at what scope

The effect is scoped to the single Fabric item named by `workspaceId` and `itemId` — not tenant-wide. The caller needs the delegated scope `OneLake.ReadWrite.All`. Both user identities and service principal/managed identities are supported.

## Limitations

This API is part of a Preview release, provided for evaluation and development purposes only, and is not recommended for production use — it may change based on feedback. Neither the spec nor the documentation states a maximum number of shortcuts allowed in a single bulk request. A 429 response signals the service rate limit was exceeded and includes a `Retry-After` header. Documented shortcut-related ceilings for the item overall: up to 100,000 shortcuts per Fabric item, up to 10 shortcuts per single OneLake path, and a maximum of 5 direct shortcut-to-shortcut links.
