---
plane: Fabric
spotultra_id: "927"
operation_id: Sections_CreateOrUpdateSection
capability: playbooks/playbook/create-or-update-section
method: PUT
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 927 — Sections_CreateOrUpdateSection

## Use this when

- I want to add a section to a Playbook without sending the whole definition.
- I want to add a child section under an existing section.
- I want to change a section's description.
- I want to rename a section.
