---
plane: Fabric
spotultra_id: "542"
operation_id: Items_CreateOrgAppAudience
capability: apps/org-app-audiences/create
method: POST
path: /v1/workspaces/{workspaceId}/orgAppAudiences
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 542 — Items_CreateOrgAppAudience

## Commonly confused with

### Fabric 541 — Items_ListOrgAppAudiences

Sibling 541 reads the OrgAppAudiences that already exist in a workspace (GET) rather than making a new one.

Choose Fabric 541 when: you want to see the OrgAppAudiences that already exist in a workspace.
Choose this operation when: a new OrgAppAudience needs to be created.

### Fabric 543 — Items_DeleteOrgAppAudience

Sibling 543 permanently removes an existing OrgAppAudience by its ID (DELETE), the opposite of bringing one into existence.

Choose Fabric 543 when: an existing OrgAppAudience needs to be removed.
Choose this operation when: a new OrgAppAudience needs to be created.

### Fabric 544 — Items_GetOrgAppAudience

Sibling 544 retrieves the properties of one already-existing OrgAppAudience by its ID (GET), rather than creating a new one.

Choose Fabric 544 when: you need the properties of an OrgAppAudience that already exists.
Choose this operation when: the OrgAppAudience doesn't exist yet and needs to be created.

### Fabric 545 — Items_UpdateOrgAppAudience

Sibling 545 changes the display name or description of an existing OrgAppAudience by its ID (PATCH), rather than bringing a new item into existence.

Choose Fabric 545 when: an existing OrgAppAudience's display name or description needs to change.
Choose this operation when: the OrgAppAudience doesn't exist yet.

### Fabric 546 — Items_GetOrgAppAudienceDefinition

Sibling 546 fetches the definition content of an already-existing OrgAppAudience (POST getDefinition), rather than creating a new item.

Choose Fabric 546 when: you need the definition content of an OrgAppAudience that already exists.
Choose this operation when: you have the required definition for a new OrgAppAudience.

### Fabric 547 — Items_UpdateOrgAppAudienceDefinition

Sibling 547 overwrites the definition content of an already-existing OrgAppAudience (POST updateDefinition), rather than creating a new item.

Choose Fabric 547 when: an existing OrgAppAudience's definition content needs to be replaced.
Choose this operation when: you have the initial definition and need to create an OrgAppAudience.
