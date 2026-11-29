---
plane: Fabric
spotultra_id: "543"
operation_id: Items_DeleteOrgAppAudience
capability: apps/org-app-audiences/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 543 — Items_DeleteOrgAppAudience

## Commonly confused with

### Fabric 541 — Items_ListOrgAppAudiences

Sibling 541 reads the OrgAppAudiences that exist in a workspace (GET) rather than removing one.

Choose Fabric 541 when: you want to see the OrgAppAudiences in a workspace, for example to find the one you intend to delete.
Choose this operation when: a specific, already-identified OrgAppAudience needs to be removed.

### Fabric 542 — Items_CreateOrgAppAudience

Sibling 542 brings a new OrgAppAudience into existence (POST), the opposite of removing one.

Choose Fabric 542 when: a new OrgAppAudience needs to be created.
Choose this operation when: an existing OrgAppAudience needs to be removed.

### Fabric 544 — Items_GetOrgAppAudience

Sibling 544 retrieves the properties of one OrgAppAudience by its ID (GET) without removing it.

Choose Fabric 544 when: you need to read a specific OrgAppAudience's properties, not remove it.
Choose this operation when: that OrgAppAudience needs to be permanently removed.

### Fabric 545 — Items_UpdateOrgAppAudience

Sibling 545 changes the display name or description of an existing OrgAppAudience (PATCH) while leaving it in place.

Choose Fabric 545 when: an OrgAppAudience should keep existing but with different properties.
Choose this operation when: the OrgAppAudience should no longer exist at all.

### Fabric 546 — Items_GetOrgAppAudienceDefinition

Sibling 546 fetches the definition content of an OrgAppAudience (POST getDefinition) without removing the item.

Choose Fabric 546 when: you need to read an OrgAppAudience's definition content, not remove the item.
Choose this operation when: the OrgAppAudience itself needs to be permanently removed.

### Fabric 547 — Items_UpdateOrgAppAudienceDefinition

Sibling 547 overwrites the definition content of an existing OrgAppAudience (POST updateDefinition) while leaving the item in place.

Choose Fabric 547 when: an OrgAppAudience's definition content needs to be replaced but the item should keep existing.
Choose this operation when: the OrgAppAudience itself needs to be permanently removed.
