---
plane: Fabric
spotultra_id: "552"
operation_id: Items_UpdateOrgApp
capability: apps/org-apps/update
method: PATCH
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 552 — Items_UpdateOrgApp

## Use this when

- You need to rename an existing OrgApp to a new display name.
- You want to update or correct an OrgApp's description.
- You're standardizing naming across a workspace's OrgApps and need to change names to match a convention.
- You want to change both an OrgApp's display name and description together, in one call.
- You need to fix a typo or outdated wording in an OrgApp's metadata without touching its packaged content.
