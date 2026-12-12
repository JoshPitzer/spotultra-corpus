---
plane: Fabric
spotultra_id: "867"
operation_id: Items_GetPlaybook
capability: playbooks/playbook/get-playbook
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 867 — Items_GetPlaybook

## Commonly confused with

### Fabric 866 — Items_ListPlaybooks

fabric/866 lists all Playbooks in a workspace; this operation returns one by ID.

Choose Fabric 866 when: you do not know the ID yet.

### Fabric 899 — Items_GetPlaybookDefinition

fabric/899 returns the Playbook's section hierarchy; this operation returns item properties only.

Choose Fabric 899 when: you need the sections.

### Fabric 350 — Items_GetItem

fabric/350 is the generic item get for any item type; this operation is the Playbook specific route.

Choose Fabric 350 when: you are working with generic item IDs.

### Fabric 713 — Items_GetPlan

fabric/713 returns a Plan item (item type `Plan`), a different item type with a similar name.

Choose Fabric 713 when: the item is a Plan.
