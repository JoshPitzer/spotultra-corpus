---
plane: Fabric
spotultra_id: "919"
operation_id: Sections_DeleteSection
capability: playbooks/playbook/delete-section
method: DELETE
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 919 — Sections_DeleteSection

## Use this when

- A section of a Playbook is no longer used.
- I want to remove one section without sending the whole Playbook definition.
- I want to remove a section with all its child sections and contexts in one call.
- I created a test section and want to clean it up.
