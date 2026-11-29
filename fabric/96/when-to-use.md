---
plane: Fabric
spotultra_id: "96"
operation_id: Tags_DeleteTag
capability: tags/tags/delete
method: DELETE
path: /v1/admin/tags/{tagId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 96 — Tags_DeleteTag

## Use this when

- As a Fabric administrator, you need to permanently remove a tag that's no longer needed, for example after a completed project or a retired department.
- You're cleaning up a tag taxonomy and want obsolete or duplicate tags gone from the tenant entirely, not just removed from individual items.
- You know the exact tag ID to delete, typically found via a list-tags call beforehand.
- You want the tag removed from every item and workspace it's currently applied to, as a side effect of deleting the tag object itself.
- An administrative tool with tenant-wide rights needs to programmatically prune tags that are no longer in use.
