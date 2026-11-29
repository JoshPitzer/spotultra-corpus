---
plane: Fabric
spotultra_id: "541"
operation_id: Items_ListOrgAppAudiences
capability: apps/org-app-audiences/list
method: GET
path: /v1/workspaces/{workspaceId}/orgAppAudiences
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 541 — Items_ListOrgAppAudiences

## Commonly confused with

### Fabric 542 — Items_CreateOrgAppAudience

Sibling 542 creates a brand-new OrgAppAudience in the workspace (POST) rather than reading what already exists.

Choose Fabric 542 when: a new OrgAppAudience needs to be provisioned in the workspace.
Choose this operation when: you need to see the OrgAppAudiences that already exist in the workspace.

### Fabric 543 — Items_DeleteOrgAppAudience

Sibling 543 permanently removes one specific OrgAppAudience, identified by its ID (DELETE), rather than reading the set of existing ones.

Choose Fabric 543 when: a specific OrgAppAudience, already identified by ID, needs to be removed.
Choose this operation when: you need the set of OrgAppAudiences in the workspace, not to remove any of them.

### Fabric 544 — Items_GetOrgAppAudience

Sibling 544 retrieves the properties of one specific OrgAppAudience by its ID (GET), rather than every OrgAppAudience in the workspace.

Choose Fabric 544 when: you already know which OrgAppAudience you want and only need that one item's properties.
Choose this operation when: you don't yet know which OrgAppAudience you need, or you want the whole set.

### Fabric 545 — Items_UpdateOrgAppAudience

Sibling 545 changes the display name or description of one existing OrgAppAudience by its ID (PATCH), rather than reading the workspace's OrgAppAudiences.

Choose Fabric 545 when: an existing OrgAppAudience's display name or description needs to change.
Choose this operation when: you're reading the workspace's OrgAppAudiences, not changing any of them.

### Fabric 546 — Items_GetOrgAppAudienceDefinition

Sibling 546 fetches the full public definition payload (its underlying files/parts) of one specific OrgAppAudience (POST getDefinition), rather than a list of items and their summary properties.

Choose Fabric 546 when: you need the underlying definition content of one already-identified OrgAppAudience.
Choose this operation when: you need to see which OrgAppAudiences exist, not their definition content.

### Fabric 547 — Items_UpdateOrgAppAudienceDefinition

Sibling 547 overwrites the full public definition payload of one specific OrgAppAudience (POST updateDefinition), rather than reading the workspace's OrgAppAudiences.

Choose Fabric 547 when: the underlying definition content of one already-identified OrgAppAudience needs to be replaced.
Choose this operation when: you're reading which OrgAppAudiences exist in the workspace, not replacing any definition content.
