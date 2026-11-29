---
plane: Fabric
spotultra_id: "554"
operation_id: Items_UpdateOrgAppDefinition
capability: apps/org-apps/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 554 — Items_UpdateOrgAppDefinition

## Commonly confused with

### Fabric 548 — Items_ListOrgApps

This operation replaces one already-identified OrgApp's definition payload; Items_ListOrgApps only reads item-level metadata for every OrgApp in a workspace, changing nothing.

Choose Fabric 548 when: you're enumerating what OrgApps exist, not modifying one.
Choose this operation when: you need to replace an OrgApp's packaged definition content.

### Fabric 549 — Items_CreateOrgApp

This operation overwrites the definition of an OrgApp that already exists; Items_CreateOrgApp brings a brand-new OrgApp into existence, optionally with an initial definition.

Choose Fabric 549 when: the OrgApp doesn't exist yet and needs to be created, whether empty or with an initial definition.
Choose this operation when: you need to replace the packaged content of an already-existing OrgApp.

### Fabric 550 — Items_DeleteOrgApp

This operation replaces an OrgApp's definition while the item itself remains in place; Items_DeleteOrgApp removes the entire OrgApp item.

Choose Fabric 550 when: you want the OrgApp itself gone.
Choose this operation when: you want to replace what the OrgApp contains while keeping the item.

### Fabric 551 — Items_GetOrgApp

This operation overwrites an OrgApp's definition payload; Items_GetOrgApp only retrieves the OrgApp's current properties, leaving it untouched.

Choose Fabric 551 when: you want to view the OrgApp's current properties, not change its content.
Choose this operation when: you need to replace what the OrgApp contains.

### Fabric 552 — Items_UpdateOrgApp

This operation replaces the OrgApp's definition payload — its packaged content; Items_UpdateOrgApp changes the OrgApp's display name and/or description instead.

Choose Fabric 552 when: you're changing the OrgApp's display name or description, not its packaged content.
Choose this operation when: you need to replace what the OrgApp contains.

### Fabric 553 — Items_GetOrgAppDefinition

This operation overwrites the OrgApp's definition payload with new content; Items_GetOrgAppDefinition retrieves the OrgApp's current definition payload without changing it.

Choose Fabric 553 when: you need to read the OrgApp's current definition, not change it.
Choose this operation when: you need to replace the OrgApp's packaged content with a new definition.
