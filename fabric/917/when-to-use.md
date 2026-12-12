---
plane: Fabric
spotultra_id: "917"
operation_id: Contexts_DeleteContext
capability: playbooks/playbook/delete-context
method: DELETE
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 917 — Contexts_DeleteContext

## Use this when

- A context in a Playbook section is out of date and should no longer be offered.
- I uploaded a document or added a reference to the wrong group and want to remove it.
- I want to remove one context and keep its group and section.
- A reference context points to a source that no longer exists.
