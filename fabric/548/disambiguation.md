---
plane: Fabric
spotultra_id: "548"
operation_id: Items_ListOrgApps
capability: apps/org-apps/list
method: GET
path: /v1/workspaces/{workspaceId}/orgApps
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 548 — Items_ListOrgApps

## Commonly confused with

### Fabric 549 — Items_CreateOrgApp

This operation lists the OrgApps already in a workspace; Items_CreateOrgApp provisions a brand-new OrgApp in the workspace instead.

Choose Fabric 549 when: you need to bring a new OrgApp into existence in a workspace.
Choose this operation when: you want to see the OrgApps that already exist, not add one.

### Fabric 550 — Items_DeleteOrgApp

This operation lists all OrgApps in a workspace; Items_DeleteOrgApp permanently removes one already-identified OrgApp.

Choose Fabric 550 when: you already know which OrgApp to remove and want it gone.
Choose this operation when: you want to see the full set of OrgApps, not remove one.

### Fabric 551 — Items_GetOrgApp

This operation returns every OrgApp in a workspace; Items_GetOrgApp returns the properties of a single OrgApp you already know the ID of.

Choose Fabric 551 when: you have one specific OrgApp's ID and want just that item's details.
Choose this operation when: you don't have a specific OrgApp ID yet, or you want the whole set.

### Fabric 552 — Items_UpdateOrgApp

This operation only reads the workspace's OrgApp inventory; Items_UpdateOrgApp changes the display name or description of one already-identified OrgApp.

Choose Fabric 552 when: you need to rename or redescribe a specific OrgApp.
Choose this operation when: you're browsing or enumerating OrgApps, not changing one.

### Fabric 553 — Items_GetOrgAppDefinition

This operation lists OrgApp item records (metadata); Items_GetOrgAppDefinition retrieves the full definition payload — the actual packaged content — of one specific OrgApp.

Choose Fabric 553 when: you need the OrgApp's underlying definition parts, not just its metadata.
Choose this operation when: metadata like display name, description, and ID for each OrgApp is all you need.

### Fabric 554 — Items_UpdateOrgAppDefinition

This operation only reads the list of OrgApps in a workspace; Items_UpdateOrgAppDefinition overwrites the definition payload of one already-identified OrgApp.

Choose Fabric 554 when: you need to replace an OrgApp's packaged definition content.
Choose this operation when: you're enumerating what OrgApps exist, not modifying one.
