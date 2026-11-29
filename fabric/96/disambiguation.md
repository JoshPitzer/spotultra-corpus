---
plane: Fabric
spotultra_id: "96"
operation_id: Tags_DeleteTag
capability: tags/tags/delete
method: DELETE
path: /v1/admin/tags/{tagId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 96 — Tags_DeleteTag

## Commonly confused with

### Fabric 94 — Tags_ListTags

This sibling lists all tags (the Core-service `/v1/tags` listing, requiring only `Tag.Read.All`) rather than removing one.

Choose Fabric 94 when: the goal is to see the current tags and their IDs, for example to find the ID of the tag you want to delete.
Choose this operation when: you already know the tag's ID and want to permanently remove it.

### Fabric 93 — Tags_ListTags

This sibling lists all tags (the Admin-service `/v1/admin/tags` listing, requiring `Tenant.Read.All`/`Tenant.ReadWrite.All`) rather than removing one.

Choose Fabric 93 when: the goal is to see the current tags through the Admin service surface.
Choose this operation when: you already know the tag's ID and want to permanently remove it.

### Fabric 95 — Tags_BulkCreateTags

This sibling creates new tags rather than removing an existing one.

Choose Fabric 95 when: new tags need to be added to the tenant or a domain.
Choose this operation when: an existing tag is no longer needed and should be permanently removed.

### Fabric 97 — Tags_UpdateTag

This sibling changes this tag's properties (its display name) rather than removing it entirely.

Choose Fabric 97 when: the tag is still needed but its display name should change.
Choose this operation when: the tag itself should be permanently removed, not merely renamed.
