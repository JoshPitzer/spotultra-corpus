---
plane: Fabric
spotultra_id: "379"
operation_id: OneLakeShortcuts_CreatesShortcutsInBulk
capability: onelake/shortcuts/bulk-create
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/bulkCreate
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 379 — OneLakeShortcuts_CreatesShortcutsInBulk

## Use this when

- Someone needs to add many shortcuts to a lakehouse or other Fabric item in one request, instead of calling create once per shortcut.
- Someone is migrating or onboarding a set of external data sources (S3 buckets, ADLS Gen2 containers, and similar) into a single item all at once and wants one call to cover the whole batch.
- Someone wants to create a batch of shortcuts and apply the same conflict-handling policy (abort, overwrite, or generate a unique name) uniformly across all of them.
- Someone is willing to track a long-running operation to completion, rather than needing an immediate, fully synchronous result for every shortcut.
- Someone wants a single response that reports success or failure separately for each shortcut in the batch, so partial failures in a large set don't need to be diagnosed one shortcut at a time.
- Someone is creating shortcuts that need the same CSV-to-Delta transform applied consistently across a group of them.
