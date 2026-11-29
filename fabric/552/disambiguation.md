---
plane: Fabric
spotultra_id: "552"
operation_id: Items_UpdateOrgApp
capability: apps/org-apps/update
method: PATCH
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 552 — Items_UpdateOrgApp

## Commonly confused with

### Fabric 548 — Items_ListOrgApps

This operation changes an already-identified OrgApp's display name or description; Items_ListOrgApps only reads the OrgApps that exist in a workspace, changing nothing.

Choose Fabric 548 when: you're browsing or enumerating OrgApps, not changing one.
Choose this operation when: you need to rename or redescribe a specific OrgApp.

### Fabric 549 — Items_CreateOrgApp

This operation updates an OrgApp that already exists; Items_CreateOrgApp brings a brand-new OrgApp into existence.

Choose Fabric 549 when: the OrgApp doesn't exist yet.
Choose this operation when: the OrgApp already exists and you're changing its name or description.

### Fabric 550 — Items_DeleteOrgApp

This operation changes an OrgApp's metadata while the item continues to exist; Items_DeleteOrgApp removes the OrgApp entirely.

Choose Fabric 550 when: you want the OrgApp removed, not modified.
Choose this operation when: you want to rename or redescribe the OrgApp, keeping it in place.

### Fabric 551 — Items_GetOrgApp

This operation changes an OrgApp's display name or description; Items_GetOrgApp only retrieves its current properties, leaving it untouched.

Choose Fabric 551 when: you only need to view the OrgApp's current properties.
Choose this operation when: you need to change its display name or description.

### Fabric 553 — Items_GetOrgAppDefinition

This operation changes an OrgApp's item-level metadata (display name, description); Items_GetOrgAppDefinition retrieves the OrgApp's full definition payload — its packaged content — without changing anything.

Choose Fabric 553 when: you need to read the OrgApp's underlying definition, not rename or redescribe it.
Choose this operation when: you're changing the OrgApp's display name or description.

### Fabric 554 — Items_UpdateOrgAppDefinition

This operation changes an OrgApp's display name and/or description; Items_UpdateOrgAppDefinition replaces the OrgApp's definition payload — its packaged content — instead.

Choose Fabric 554 when: you need to replace what the OrgApp contains.
Choose this operation when: you're changing the OrgApp's display name or description, not its packaged content.
