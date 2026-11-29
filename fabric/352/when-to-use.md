---
plane: Fabric
spotultra_id: "352"
operation_id: Tags_ApplyTags
capability: tags/item-tags/apply
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/applyTags
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 352 — Tags_ApplyTags

## Use this when

- You need to attach one or more existing tags to a specific notebook, lakehouse, report, or other item in a workspace.
- You're organizing items by classification (for example, "Finance" or "Human resources") and need to label a particular item with those tags.
- You have a batch of tag IDs already created and want to associate all of them with a single item in one call.
- You're building an automation (running as a service principal or managed identity) that applies governance or department tags to items as they're created.
- You have contributor-or-higher access to a workspace and want to tag an item you can edit, without needing tenant-wide administrator rights.
