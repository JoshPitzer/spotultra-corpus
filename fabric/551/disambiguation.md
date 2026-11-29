---
plane: Fabric
spotultra_id: "551"
operation_id: Items_GetOrgApp
capability: apps/org-apps/get
method: GET
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 551 — Items_GetOrgApp

## Commonly confused with

### Fabric 548 — Items_ListOrgApps

This operation retrieves one already-identified OrgApp; Items_ListOrgApps returns every OrgApp in a workspace instead of a single one.

Choose Fabric 548 when: you don't yet know which specific OrgApp you want, or you want the whole set.
Choose this operation when: you already have one specific OrgApp's ID and want just that item's details.

### Fabric 549 — Items_CreateOrgApp

This operation reads an existing OrgApp's properties; Items_CreateOrgApp brings a brand-new OrgApp into existence.

Choose Fabric 549 when: the OrgApp doesn't exist yet and needs to be created.
Choose this operation when: the OrgApp already exists and you want its current details.

### Fabric 550 — Items_DeleteOrgApp

This operation only reads an OrgApp's properties, leaving it untouched; Items_DeleteOrgApp permanently removes it.

Choose Fabric 550 when: you want the OrgApp gone.
Choose this operation when: you want to view the OrgApp's details, not remove it.

### Fabric 552 — Items_UpdateOrgApp

This operation only retrieves an OrgApp's current properties; Items_UpdateOrgApp changes its display name or description.

Choose Fabric 552 when: you need to rename or redescribe the OrgApp.
Choose this operation when: you only need to view its current properties, not change them.

### Fabric 553 — Items_GetOrgAppDefinition

This operation returns the OrgApp's item-level metadata (name, description, folder, labels); Items_GetOrgAppDefinition returns the OrgApp's full definition payload — its packaged content.

Choose Fabric 553 when: you need the OrgApp's underlying definition parts, not just its metadata.
Choose this operation when: metadata about the OrgApp is all you need.

### Fabric 554 — Items_UpdateOrgAppDefinition

This operation only reads an OrgApp's properties; Items_UpdateOrgAppDefinition overwrites its definition payload.

Choose Fabric 554 when: you need to replace what the OrgApp contains.
Choose this operation when: you want to view the OrgApp's current properties, not change its content.
