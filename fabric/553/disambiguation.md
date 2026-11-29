---
plane: Fabric
spotultra_id: "553"
operation_id: Items_GetOrgAppDefinition
capability: apps/org-apps/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 553 — Items_GetOrgAppDefinition

## Commonly confused with

### Fabric 548 — Items_ListOrgApps

This operation retrieves the full definition payload of one specific OrgApp; Items_ListOrgApps returns item-level metadata for every OrgApp in a workspace, not any single item's packaged content.

Choose Fabric 548 when: metadata like display name, description, and ID for each OrgApp is all you need.
Choose this operation when: you need the OrgApp's underlying definition parts, not just its metadata.

### Fabric 549 — Items_CreateOrgApp

This operation reads back the definition of an OrgApp that already exists; Items_CreateOrgApp brings a brand-new OrgApp into existence, optionally supplying its definition up front.

Choose Fabric 549 when: the OrgApp itself doesn't exist yet and needs to be created.
Choose this operation when: you need to read back the packaged content of an OrgApp that's already been created.

### Fabric 550 — Items_DeleteOrgApp

This operation reads an OrgApp's definition without altering or removing anything; Items_DeleteOrgApp permanently removes the OrgApp and its content outright.

Choose Fabric 550 when: you want the OrgApp permanently removed.
Choose this operation when: you need to read the OrgApp's packaged content, not delete it.

### Fabric 551 — Items_GetOrgApp

This operation returns the OrgApp's full definition payload — its packaged content; Items_GetOrgApp returns the OrgApp's item-level metadata (name, description, folder, labels), not its content.

Choose Fabric 551 when: metadata about the OrgApp is all you need.
Choose this operation when: you need the OrgApp's underlying definition parts, not just its metadata.

### Fabric 552 — Items_UpdateOrgApp

This operation retrieves an OrgApp's definition payload; Items_UpdateOrgApp changes the OrgApp's display name or description, not its content.

Choose Fabric 552 when: you're changing the OrgApp's display name or description.
Choose this operation when: you need to read the OrgApp's underlying definition, not rename or redescribe it.

### Fabric 554 — Items_UpdateOrgAppDefinition

This operation retrieves the OrgApp's current definition payload; Items_UpdateOrgAppDefinition overwrites that definition payload with new content instead.

Choose Fabric 554 when: you need to replace the OrgApp's packaged content with a new definition.
Choose this operation when: you need to read the OrgApp's current definition, not change it.
