---
plane: Fabric
spotultra_id: "853"
operation_id: Items_DeletePlaybook
capability: playbooks/playbook/delete-playbook
method: DELETE
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 853 — Items_DeletePlaybook

## Use this when

- I no longer need a Playbook and want to remove it from the workspace.
- I created a test Playbook and want to clean it up.
- I have replaced a Playbook with a new one and want to remove the old item.
- I want to stop a Playbook's content from being part of the workspace at all, not just change its sections.
