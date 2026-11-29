---
plane: Fabric
spotultra_id: "545"
operation_id: Items_UpdateOrgAppAudience
capability: apps/org-app-audiences/update
method: PATCH
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 545 — Items_UpdateOrgAppAudience

## Commonly confused with

### Fabric 541 — Items_ListOrgAppAudiences

Sibling 541 reads every OrgAppAudience in a workspace (GET) rather than changing one.

Choose Fabric 541 when: you want to see the OrgAppAudiences in a workspace, for example to find the one you intend to update.
Choose this operation when: a specific, already-identified OrgAppAudience's display name or description needs to change.

### Fabric 542 — Items_CreateOrgAppAudience

Sibling 542 brings a new OrgAppAudience into existence (POST) rather than changing one that already exists.

Choose Fabric 542 when: the OrgAppAudience doesn't exist yet and needs to be created.
Choose this operation when: an existing OrgAppAudience's display name or description needs to change.

### Fabric 543 — Items_DeleteOrgAppAudience

Sibling 543 permanently removes the OrgAppAudience (DELETE) rather than changing its properties.

Choose Fabric 543 when: the OrgAppAudience should no longer exist at all.
Choose this operation when: the OrgAppAudience should keep existing, just with a different display name or description.

### Fabric 544 — Items_GetOrgAppAudience

Sibling 544 only reads the OrgAppAudience's current properties (GET) without changing anything.

Choose Fabric 544 when: you only need to read the OrgAppAudience's current properties, not change them.
Choose this operation when: the OrgAppAudience's display name or description needs to change.

### Fabric 546 — Items_GetOrgAppAudienceDefinition

Sibling 546 fetches the OrgAppAudience's full public definition payload (POST getDefinition) rather than changing its display name or description.

Choose Fabric 546 when: you need to read the OrgAppAudience's underlying definition content.
Choose this operation when: the OrgAppAudience's display name or description needs to change, not its definition content.

### Fabric 547 — Items_UpdateOrgAppAudienceDefinition

Sibling 547 overwrites the OrgAppAudience's full public definition payload (POST updateDefinition), a different set of content than the display name and description this operation changes.

Choose Fabric 547 when: the OrgAppAudience's underlying definition content needs to be replaced.
Choose this operation when: only the OrgAppAudience's display name or description needs to change.
