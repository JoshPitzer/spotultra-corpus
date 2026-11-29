---
plane: Fabric
spotultra_id: "97"
operation_id: Tags_UpdateTag
capability: tags/tags/update
method: PATCH
path: /v1/admin/tags/{tagId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 97 — Tags_UpdateTag

## Commonly confused with

### Fabric 94 — Tags_ListTags

This sibling lists all tags (the Core-service `/v1/tags` listing, requiring only `Tag.Read.All`) rather than changing one.

Choose Fabric 94 when: the goal is to see the current tags and their IDs, for example to find the ID of the tag you want to rename.
Choose this operation when: you already know the tag's ID and want to change its display name.

### Fabric 93 — Tags_ListTags

This sibling lists all tags (the Admin-service `/v1/admin/tags` listing, requiring `Tenant.Read.All`/`Tenant.ReadWrite.All`) rather than changing one.

Choose Fabric 93 when: the goal is to see the current tags through the Admin service surface.
Choose this operation when: you already know the tag's ID and want to change its display name.

### Fabric 95 — Tags_BulkCreateTags

This sibling creates new tags rather than changing an existing one.

Choose Fabric 95 when: the tag doesn't exist yet and needs to be created.
Choose this operation when: the tag already exists and only its display name needs to change.

### Fabric 96 — Tags_DeleteTag

This sibling removes this tag entirely rather than changing its properties.

Choose Fabric 96 when: the tag is no longer needed and should be permanently removed.
Choose this operation when: the tag is still needed but its display name needs to change.
