---
plane: Fabric
spotultra_id: "553"
operation_id: Items_GetOrgAppDefinition
capability: apps/org-apps/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 553 — Items_GetOrgAppDefinition

## Use this when

- You need to download or inspect the actual packaged content of an OrgApp, not just its name and description.
- You're backing up an OrgApp's definition before making changes to it.
- You want to copy an OrgApp's definition so it can be recreated or applied elsewhere.
- You're comparing an OrgApp's current definition against a source-controlled version as part of a CI/CD workflow.
- You need to review what an OrgApp's definition parts actually contain before trusting or approving it.
