---
plane: Fabric
spotultra_id: "549"
operation_id: Items_CreateOrgApp
capability: apps/org-apps/create
method: POST
path: /v1/workspaces/{workspaceId}/orgApps
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 549 — Items_CreateOrgApp

## Commonly confused with

### Fabric 548 — Items_ListOrgApps

This operation creates a new OrgApp; Items_ListOrgApps only reads the OrgApps that already exist in a workspace.

Choose Fabric 548 when: you want to see the OrgApps already in a workspace.
Choose this operation when: you need to bring a new OrgApp into existence.

### Fabric 550 — Items_DeleteOrgApp

This operation adds a new OrgApp to a workspace; Items_DeleteOrgApp permanently removes an already-identified OrgApp.

Choose Fabric 550 when: you want an existing OrgApp gone.
Choose this operation when: you want a new OrgApp brought into being.

### Fabric 551 — Items_GetOrgApp

This operation creates a new OrgApp; Items_GetOrgApp only retrieves the properties of one OrgApp that already exists.

Choose Fabric 551 when: you already have an OrgApp's ID and want its current details.
Choose this operation when: the OrgApp doesn't exist yet and needs to be created.

### Fabric 552 — Items_UpdateOrgApp

This operation creates a brand-new OrgApp; Items_UpdateOrgApp changes the display name or description of an OrgApp that already exists.

Choose Fabric 552 when: you're renaming or redescribing an existing OrgApp.
Choose this operation when: the OrgApp doesn't exist yet.

### Fabric 553 — Items_GetOrgAppDefinition

This operation creates an OrgApp, optionally supplying its definition up front; Items_GetOrgAppDefinition retrieves the definition payload of an OrgApp that already exists.

Choose Fabric 553 when: you need to read back the packaged content of an OrgApp that's already been created.
Choose this operation when: the OrgApp itself doesn't exist yet and needs to be created.

### Fabric 554 — Items_UpdateOrgAppDefinition

This operation creates a new OrgApp; Items_UpdateOrgAppDefinition overwrites the definition payload of an OrgApp that already exists.

Choose Fabric 554 when: you need to replace the packaged content of an already-existing OrgApp.
Choose this operation when: the OrgApp doesn't exist yet and needs to be created, whether empty or with an initial definition.
