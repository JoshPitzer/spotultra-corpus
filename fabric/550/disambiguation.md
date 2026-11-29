---
plane: Fabric
spotultra_id: "550"
operation_id: Items_DeleteOrgApp
capability: apps/org-apps/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 550 — Items_DeleteOrgApp

## Commonly confused with

### Fabric 548 — Items_ListOrgApps

This operation removes one already-identified OrgApp; Items_ListOrgApps only reads the set of OrgApps that exist in a workspace, without changing anything.

Choose Fabric 548 when: you want to see the OrgApps in a workspace, including to find the one you might later delete.
Choose this operation when: you already know which OrgApp to remove and want it gone.

### Fabric 549 — Items_CreateOrgApp

This operation deletes an OrgApp by ID; Items_CreateOrgApp brings a brand-new OrgApp into existence.

Choose Fabric 549 when: you want a new OrgApp created.
Choose this operation when: you want an existing OrgApp permanently removed.

### Fabric 551 — Items_GetOrgApp

This operation permanently removes an OrgApp; Items_GetOrgApp only retrieves that OrgApp's current properties, leaving it untouched.

Choose Fabric 551 when: you want to read an OrgApp's details, not remove it.
Choose this operation when: you want the OrgApp gone.

### Fabric 552 — Items_UpdateOrgApp

This operation deletes an OrgApp entirely; Items_UpdateOrgApp only changes its display name or description while the item continues to exist.

Choose Fabric 552 when: you want to rename or redescribe the OrgApp, keeping it in place.
Choose this operation when: you want the OrgApp removed, not modified.

### Fabric 553 — Items_GetOrgAppDefinition

This operation deletes the OrgApp and its content outright; Items_GetOrgAppDefinition retrieves the OrgApp's definition payload without altering or removing anything.

Choose Fabric 553 when: you need to read the OrgApp's packaged content, not delete it.
Choose this operation when: you want the OrgApp permanently removed.

### Fabric 554 — Items_UpdateOrgAppDefinition

This operation removes the entire OrgApp item; Items_UpdateOrgAppDefinition only replaces the OrgApp's definition payload, leaving the item itself in place.

Choose Fabric 554 when: you want to replace what the OrgApp contains while keeping the item.
Choose this operation when: you want the OrgApp itself gone.
