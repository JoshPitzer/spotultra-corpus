---
plane: Fabric
spotultra_id: "94"
operation_id: Tags_ListTags
capability: tags/tags/list
method: GET
path: /v1/tags
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 94 — Tags_ListTags

## Commonly confused with

### Fabric 93 — Tags_ListTags

This sibling is the Admin-service listing at `/v1/admin/tags`, not the Core-service listing at `/v1/tags`. Both operation descriptions read identically ("Returns a list of all the tenant's tags") and both spec records state no functional difference, but their own official Microsoft Learn pages are documented separately and diverge in two concrete, evidenced ways: the required delegated scope, and the named response schema. This operation (`/v1/tags`) requires only `Tag.Read.All`, a tag-specific read scope, and returns a `Tags` object whose items are typed `Tag`. The sibling (`/v1/admin/tags`) requires `Tenant.Read.All` or `Tenant.ReadWrite.All`, a tenant-wide scope, and returns an `AdminTagsInfo` object whose items are typed `AdminTagInfo`. Neither documentation page states in prose that the two return different tag sets; the distinction that can be honestly confirmed from the evidence is the service classification (Core vs. Admin) and the scope/schema difference, not a stated difference in which tags are included in the result.

Choose Fabric 93 when: the caller holds tenant-wide `Tenant.Read.All`/`Tenant.ReadWrite.All` scope and is calling through the Admin service surface (`/v1/admin/tags`), typically as part of an administrative or governance tool.
Choose this operation when: the caller holds only the tag-specific `Tag.Read.All` scope and is calling through the Core service surface (`/v1/tags`), typically as part of ordinary tagging work such as picking a tag to apply.

### Fabric 95 — Tags_BulkCreateTags

This sibling creates new tags rather than listing existing ones.

Choose Fabric 95 when: the goal is to create one or more brand-new tags in the tenant or a domain.
Choose this operation when: the goal is to read the tags that already exist.

### Fabric 97 — Tags_UpdateTag

This sibling changes the display name of an existing tag rather than listing tags.

Choose Fabric 97 when: the goal is to rename a single tag that's already known by its ID.
Choose this operation when: the goal is to retrieve the current list of tags, for example to find a tag's ID before renaming it.

### Fabric 96 — Tags_DeleteTag

This sibling permanently removes an existing tag rather than listing tags.

Choose Fabric 96 when: the goal is to delete a specific tag by its ID.
Choose this operation when: the goal is to see which tags exist, for example before deciding which one to delete.
