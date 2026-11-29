---
plane: Fabric
spotultra_id: "546"
operation_id: Items_GetOrgAppAudienceDefinition
capability: apps/org-app-audiences/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 546 — Items_GetOrgAppAudienceDefinition

## Use this when

- You need the actual underlying content of an OrgAppAudience, not just its display name and description.
- You're exporting an OrgAppAudience's definition for a CI/CD or source-control workflow.
- You want to inspect or back up the file parts that make up an OrgAppAudience before making changes.
- You're comparing an OrgAppAudience's current definition against a previous or reference version.
- You need to pull an OrgAppAudience's definition to use as the starting point for updating it.
