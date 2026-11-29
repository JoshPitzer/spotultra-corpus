---
plane: Fabric
spotultra_id: "379"
operation_id: OneLakeShortcuts_CreatesShortcutsInBulk
capability: onelake/shortcuts/bulk-create
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/bulkCreate
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 379 — OneLakeShortcuts_CreatesShortcutsInBulk

## 1. Onboarding a batch of external data sources at once

A team is standing up a new lakehouse and needs shortcuts to a dozen different ADLS Gen2 and S3 locations. Submitting all of them as one bulk-create request avoids issuing a dozen separate create calls and lets the batch run as a single tracked operation.

## 2. Migrating a set of shortcuts from one item layout to another

An engineer is reorganizing an item's folder structure and needs to recreate a group of shortcuts under new paths in a single pass. Bulk creation applies one conflict policy consistently across the whole set rather than handling each shortcut's conflict individually.

## 3. Creating shortcuts with a shared CSV-to-Delta transform

A data team has several CSV-based external folders that all need to be exposed as Delta tables through shortcuts with the same transform settings. Bulk creation lets each shortcut in the request carry its own `csvToDelta` transform while the whole group is submitted together.
