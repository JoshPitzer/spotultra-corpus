---
plane: Fabric
spotultra_id: "546"
operation_id: Items_GetOrgAppAudienceDefinition
capability: apps/org-app-audiences/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 546 — Items_GetOrgAppAudienceDefinition

## Commonly confused with

### Fabric 541 — Items_ListOrgAppAudiences

Sibling 541 lists every OrgAppAudience in a workspace with their summary properties (GET), not the definition content of one specific item.

Choose Fabric 541 when: you need to see which OrgAppAudiences exist in a workspace, not their underlying content.
Choose this operation when: you already know which OrgAppAudience you want and need its full definition content.

### Fabric 542 — Items_CreateOrgAppAudience

Fabric 542 creates a new OrgAppAudience and requires its initial definition.

Choose Fabric 542 when: the OrgAppAudience doesn't exist yet and needs to be created.
Choose this operation when: the OrgAppAudience already exists and you need to read its definition content.

### Fabric 543 — Items_DeleteOrgAppAudience

Sibling 543 permanently removes the OrgAppAudience (DELETE) rather than reading its definition content.

Choose Fabric 543 when: the OrgAppAudience needs to be permanently removed.
Choose this operation when: you need to read the OrgAppAudience's definition content, not remove it.

### Fabric 544 — Items_GetOrgAppAudience

Sibling 544 retrieves only the OrgAppAudience's summary properties — display name, description, sensitivity label, and similar (GET) — not its underlying definition content.

Choose Fabric 544 when: you need the OrgAppAudience's summary properties, such as display name or sensitivity label.
Choose this operation when: you need the OrgAppAudience's full definition content — its underlying file parts.

### Fabric 545 — Items_UpdateOrgAppAudience

Sibling 545 changes the OrgAppAudience's display name or description (PATCH), not its definition content, and reads nothing back beyond the updated item.

Choose Fabric 545 when: the OrgAppAudience's display name or description needs to change.
Choose this operation when: you need to read the OrgAppAudience's definition content.

### Fabric 547 — Items_UpdateOrgAppAudienceDefinition

Sibling 547 overwrites the OrgAppAudience's full public definition payload (POST updateDefinition) — the reverse direction of this operation, which only reads that content.

Choose Fabric 547 when: the OrgAppAudience's definition content needs to be replaced.
Choose this operation when: you need to read the OrgAppAudience's current definition content, not change it.
