---
plane: Fabric
spotultra_id: "543"
operation_id: Items_DeleteOrgAppAudience
capability: apps/org-app-audiences/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 543 — Items_DeleteOrgAppAudience

## Use this when

- You want a specific OrgAppAudience permanently removed from its workspace.
- You're decommissioning an organizational app and need to clean up the OrgAppAudience it no longer needs.
- You've identified an obsolete or duplicate OrgAppAudience and want it deleted.
- You need to free up a workspace's item quota by removing an OrgAppAudience that's no longer used.
