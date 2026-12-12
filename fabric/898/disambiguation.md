---
plane: Fabric
spotultra_id: "898"
operation_id: Items_CreatePlaybook
capability: playbooks/playbook/create-playbook
method: POST
path: /v1/workspaces/{workspaceId}/playbooks
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 898 — Items_CreatePlaybook

## Commonly confused with

### Fabric 901 — Items_UpdatePlaybookDefinition

fabric/901 replaces the section hierarchy of an existing Playbook; this operation creates a new one.

Choose Fabric 901 when: the Playbook already exists.

### Fabric 344 — Items_CreateItem

fabric/344 is the generic item create for any item type; this operation is the Playbook specific route.

Choose Fabric 344 when: you are creating items of several types generically.

### Fabric 715 — Items_CreatePlan

fabric/715 creates a Plan item (item type `Plan`), a different item type with a similar name.

Choose Fabric 715 when: you want a Plan.
