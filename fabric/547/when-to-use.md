---
plane: Fabric
spotultra_id: "547"
operation_id: Items_UpdateOrgAppAudienceDefinition
capability: apps/org-app-audiences/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 547 — Items_UpdateOrgAppAudienceDefinition

## Use this when

- You need to replace an OrgAppAudience's underlying content with a new version.
- You're pushing a definition from source control back into an OrgAppAudience as part of a CI/CD deployment.
- You want an OrgAppAudience's `.platform` metadata refreshed at the same time its definition is replaced.
- You're restoring an OrgAppAudience's definition from a known-good backup.
- You need to overwrite an OrgAppAudience's definition entirely, rather than change its display name or description.
