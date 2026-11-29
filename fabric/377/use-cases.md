---
plane: Fabric
spotultra_id: "377"
operation_id: OneLakeShortcuts_ListShortcuts
capability: onelake/shortcuts/list
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 377 — OneLakeShortcuts_ListShortcuts

## 1. Auditing a lakehouse's external data sources

A data governance reviewer wants a complete picture of everywhere a lakehouse pulls data from without copying it. Listing the item's shortcuts, including those in nested subfolders, surfaces every target — internal OneLake locations and external systems like S3 or ADLS Gen2 — in one pass.

## 2. Checking for a naming conflict before creating a shortcut

An engineer is about to add a new shortcut to an item and wants to know whether a shortcut with that name and path already exists, since creating one blindly could collide. Listing the existing shortcuts first (optionally scoped to the intended parent path) shows what is already there.

## 3. Paging through a large shortcut inventory

An item has accumulated a large number of shortcuts over time, more than fit in one response page. Using the returned continuation token on successive calls lets someone retrieve the complete set page by page instead of missing entries past the first page.
