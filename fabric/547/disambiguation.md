---
plane: Fabric
spotultra_id: "547"
operation_id: Items_UpdateOrgAppAudienceDefinition
capability: apps/org-app-audiences/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 547 — Items_UpdateOrgAppAudienceDefinition

## Commonly confused with

### Fabric 541 — Items_ListOrgAppAudiences

Sibling 541 lists every OrgAppAudience in a workspace with their summary properties (GET) rather than replacing one item's definition content.

Choose Fabric 541 when: you need to see which OrgAppAudiences exist in a workspace.
Choose this operation when: you already know which OrgAppAudience you want and need to replace its definition content.

### Fabric 542 — Items_CreateOrgAppAudience

Fabric 542 creates a new OrgAppAudience and requires its initial definition.

Choose Fabric 542 when: you have the initial definition and need to create an OrgAppAudience.
Choose this operation when: the OrgAppAudience already exists and its definition content needs to be replaced.

### Fabric 543 — Items_DeleteOrgAppAudience

Sibling 543 permanently removes the OrgAppAudience (DELETE) rather than replacing its definition content.

Choose Fabric 543 when: the OrgAppAudience should no longer exist at all.
Choose this operation when: the OrgAppAudience should keep existing, just with different definition content.

### Fabric 544 — Items_GetOrgAppAudience

Sibling 544 only reads the OrgAppAudience's summary properties (GET) — it changes nothing.

Choose Fabric 544 when: you only need to read the OrgAppAudience's summary properties.
Choose this operation when: the OrgAppAudience's definition content needs to be replaced.

### Fabric 545 — Items_UpdateOrgAppAudience

Sibling 545 changes the OrgAppAudience's display name or description (PATCH), not its definition content.

Choose Fabric 545 when: only the OrgAppAudience's display name or description needs to change.
Choose this operation when: the OrgAppAudience's underlying definition content needs to be replaced.

### Fabric 546 — Items_GetOrgAppAudienceDefinition

Sibling 546 reads the OrgAppAudience's current definition content (POST getDefinition) — the reverse direction of this operation, which writes new content.

Choose Fabric 546 when: you need to read the OrgAppAudience's current definition content, not change it.
Choose this operation when: the OrgAppAudience's definition content needs to be replaced with new content.
