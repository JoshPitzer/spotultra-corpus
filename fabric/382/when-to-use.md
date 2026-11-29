---
plane: Fabric
spotultra_id: "382"
operation_id: Tags_UnapplyTags
capability: tags/item-tags/unapply
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/unapplyTags
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 382 — Tags_UnapplyTags

## Use this when

- You need to remove one or more tags that were mistakenly or previously applied to a specific item.
- An item's classification changed and the old tags (for example, "Marketing Q1") no longer apply and need to come off.
- You're cleaning up tags on an item without wanting to delete the tags themselves, since they're still used elsewhere.
- You're building an automation (running as a service principal or managed identity) that strips outdated tags from items as part of a lifecycle process.
- You have contributor-or-higher access to a workspace and want to remove a tag from an item you can edit, without needing tenant-wide administrator rights.
