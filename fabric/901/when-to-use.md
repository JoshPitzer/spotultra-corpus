---
plane: Fabric
spotultra_id: "901"
operation_id: Items_UpdatePlaybookDefinition
capability: playbooks/playbook/update-playbook-definition
method: POST
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 901 — Items_UpdatePlaybookDefinition

## Use this when

- I want to add, rename or remove several sections of a Playbook in one change.
- I keep a Playbook's definition in source control and want to deploy it.
- I want a Playbook to match a definition exactly.
- I want to update the item's metadata from a `.platform` part at the same time.
