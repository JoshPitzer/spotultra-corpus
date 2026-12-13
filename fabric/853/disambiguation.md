---
plane: Fabric
spotultra_id: "853"
operation_id: Items_DeletePlaybook
capability: playbooks/playbook/delete-playbook
method: DELETE
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 853 — Items_DeletePlaybook

## Commonly confused with

### Fabric 348 — Items_DeleteItem

fabric/348 is the generic item delete for any item type; this operation is the Playbook specific route.

Choose Fabric 348 when: you are working with generic item IDs or several item types.

### Fabric 711 — Items_DeletePlan

fabric/711 deletes a Plan item (item type `Plan`, under `/plans`), a different item type with a similar name; this operation deletes a Playbook.

Choose Fabric 711 when: the item is a Plan, not a Playbook.

### Fabric 901 — Items_UpdatePlaybookDefinition

fabric/901 keeps the Playbook and removes the sections a new definition leaves out; this operation removes the whole item.

Choose Fabric 901 when: only some sections should go.

### Fabric 886 — Items_UpdatePlaybook

fabric/886 renames or redescribes the Playbook and keeps it; this operation removes it.

Choose Fabric 886 when: the Playbook should stay with a new name or description.

### Fabric 919 — Sections_DeleteSection

fabric/919 deletes one section of the Playbook, and with `recursive` everything beneath it, and keeps the item; this operation removes the whole Playbook.

Choose Fabric 919 when: only one section should go.
