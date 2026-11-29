---
plane: Fabric
spotultra_id: "545"
operation_id: Items_UpdateOrgAppAudience
capability: apps/org-app-audiences/update
method: PATCH
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 545 — Items_UpdateOrgAppAudience

## Use this when

- You need to rename an existing OrgAppAudience.
- You want to change the description on an OrgAppAudience without recreating it.
- You're correcting a typo or outdated wording in an OrgAppAudience's display name or description.
- You want an OrgAppAudience's name and description to reflect a change in what it's used for, while keeping the item itself and its ID intact.
