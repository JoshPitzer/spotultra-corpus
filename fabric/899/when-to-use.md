---
plane: Fabric
spotultra_id: "899"
operation_id: Items_GetPlaybookDefinition
capability: playbooks/playbook/get-playbook-definition
method: POST
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 899 — Items_GetPlaybookDefinition

## Use this when

- I want to see a Playbook's whole section hierarchy in one call.
- I need a section's full path for a role assignment or context call.
- I want to keep a Playbook's definition in source control.
- I want to change the hierarchy and need the current definition first.
