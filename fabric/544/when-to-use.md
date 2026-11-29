---
plane: Fabric
spotultra_id: "544"
operation_id: Items_GetOrgAppAudience
capability: apps/org-app-audiences/get
method: GET
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 544 — Items_GetOrgAppAudience

## Use this when

- You already know which OrgAppAudience you want and need its current properties.
- You want to confirm an OrgAppAudience's display name, description, or folder before making changes to it.
- You need to check whether a sensitivity label is applied to a specific OrgAppAudience.
- You want to find the OneLake storage path for a specific OrgAppAudience.
- You need to verify a specific OrgAppAudience still exists before performing another action on it.
- You want to see the default identity configured on a specific OrgAppAudience.
