---
plane: Fabric
spotultra_id: "544"
operation_id: Items_GetOrgAppAudience
capability: apps/org-app-audiences/get
method: GET
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 544 — Items_GetOrgAppAudience

## Commonly confused with

### Fabric 541 — Items_ListOrgAppAudiences

Sibling 541 returns every OrgAppAudience in a workspace (GET, no item ID) rather than one specific item.

Choose Fabric 541 when: you don't yet know which OrgAppAudience you need, or you want the whole set.
Choose this operation when: you already know the specific OrgAppAudience's ID and want its properties.

### Fabric 542 — Items_CreateOrgAppAudience

Sibling 542 brings a new OrgAppAudience into existence (POST) rather than reading one that already exists.

Choose Fabric 542 when: the OrgAppAudience doesn't exist yet and needs to be created.
Choose this operation when: the OrgAppAudience already exists and you need its properties.

### Fabric 543 — Items_DeleteOrgAppAudience

Sibling 543 permanently removes the OrgAppAudience (DELETE) rather than reading its properties.

Choose Fabric 543 when: the OrgAppAudience needs to be permanently removed.
Choose this operation when: you need to read the OrgAppAudience's current properties, not remove it.

### Fabric 545 — Items_UpdateOrgAppAudience

Sibling 545 changes the display name or description of the OrgAppAudience (PATCH) rather than only reading it.

Choose Fabric 545 when: the OrgAppAudience's display name or description needs to change.
Choose this operation when: you only need to read the OrgAppAudience's current properties, not change them.

### Fabric 546 — Items_GetOrgAppAudienceDefinition

Sibling 546 fetches the OrgAppAudience's full public definition payload (POST getDefinition) — its underlying content — rather than its summary properties.

Choose Fabric 546 when: you need the OrgAppAudience's underlying definition content, not just its summary properties.
Choose this operation when: you need the OrgAppAudience's summary properties, such as display name, description, or sensitivity label.

### Fabric 547 — Items_UpdateOrgAppAudienceDefinition

Sibling 547 overwrites the OrgAppAudience's full public definition payload (POST updateDefinition) rather than reading its properties.

Choose Fabric 547 when: the OrgAppAudience's underlying definition content needs to be replaced.
Choose this operation when: you only need to read the OrgAppAudience's current properties, not change its definition.
