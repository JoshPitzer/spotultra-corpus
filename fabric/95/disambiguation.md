---
plane: Fabric
spotultra_id: "95"
operation_id: Tags_BulkCreateTags
capability: tags/tags/create
method: POST
path: /v1/admin/tags/bulkCreateTags
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 95 — Tags_BulkCreateTags

## Commonly confused with

### Fabric 94 — Tags_ListTags

This sibling lists existing tags (the Core-service `/v1/tags` listing, requiring only `Tag.Read.All`) rather than creating new ones.

Choose Fabric 94 when: the goal is to read the tags that already exist, for example to check whether a tag already exists before trying to create it.
Choose this operation when: the goal is to create one or more brand-new tags.

### Fabric 93 — Tags_ListTags

This sibling lists existing tags (the Admin-service `/v1/admin/tags` listing, requiring `Tenant.Read.All`/`Tenant.ReadWrite.All`) rather than creating new ones.

Choose Fabric 93 when: the goal is to read the full tenant tag catalog through the Admin service surface.
Choose this operation when: the goal is to create one or more brand-new tags through the Admin service surface.

### Fabric 97 — Tags_UpdateTag

This sibling changes the display name of a single existing tag rather than creating new tags.

Choose Fabric 97 when: a tag already exists and only its name needs to change.
Choose this operation when: the tags don't exist yet and need to be created, possibly several at once.

### Fabric 96 — Tags_DeleteTag

This sibling permanently removes an existing tag rather than creating new ones.

Choose Fabric 96 when: the goal is to delete a tag that is no longer needed.
Choose this operation when: the goal is to add new tags to the tenant or a domain.
