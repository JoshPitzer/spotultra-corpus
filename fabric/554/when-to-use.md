---
plane: Fabric
spotultra_id: "554"
operation_id: Items_UpdateOrgAppDefinition
capability: apps/org-apps/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 554 — Items_UpdateOrgAppDefinition

## Use this when

- You need to replace an OrgApp's packaged content with a newer version.
- You're deploying an updated application build over an existing OrgApp rather than creating a new item.
- You want to restore an OrgApp's content from a previously exported definition.
- You're syncing an OrgApp's content from source control as part of a CI/CD deployment.
- You want an OrgApp's metadata to pick up changes from a `.platform` file included in the new definition, at the same time you update its content.
