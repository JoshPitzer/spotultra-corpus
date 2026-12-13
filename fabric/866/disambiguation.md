---
plane: Fabric
spotultra_id: "866"
operation_id: Items_ListPlaybooks
capability: playbooks/playbook/list-playbooks
method: GET
path: /v1/workspaces/{workspaceId}/playbooks
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 866 — Items_ListPlaybooks

## Commonly confused with

### Fabric 867 — Items_GetPlaybook

fabric/867 returns one Playbook by ID; this operation lists all of them in the workspace.

Choose Fabric 867 when: you already know the Playbook's ID.

### Fabric 343 — Items_ListItems

fabric/343 lists items of every type in the workspace; this operation returns only Playbooks.

Choose Fabric 343 when: you need items of several types.

### Fabric 712 — Items_ListPlans

fabric/712 lists Plan items (item type `Plan`), a different item type with a similar name; this operation lists Playbooks.

Choose Fabric 712 when: you are looking for Plans.
