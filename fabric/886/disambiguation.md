---
plane: Fabric
spotultra_id: "886"
operation_id: Items_UpdatePlaybook
capability: playbooks/playbook/update-playbook
method: PATCH
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 886 — Items_UpdatePlaybook

## Commonly confused with

### Fabric 901 — Items_UpdatePlaybookDefinition

fabric/901 replaces the Playbook's section hierarchy; this operation changes only name and description.

Choose Fabric 901 when: you need to change the sections.

### Fabric 888 — Contexts_UpdateContext

fabric/888 replaces the summary of one context inside a section; this operation changes the Playbook item's own description.

Choose Fabric 888 when: the text to change belongs to a context.

### Fabric 351 — Items_UpdateItem

fabric/351 is the generic item update for any item type; this operation is the Playbook specific route.

Choose Fabric 351 when: you are working with generic item IDs.

### Fabric 714 — Items_UpdatePlan

fabric/714 updates a Plan item (item type `Plan`), a different item type with a similar name.

Choose Fabric 714 when: the item is a Plan.

### Fabric 927 — Sections_CreateOrUpdateSection

fabric/927 renames or redescribes one section inside the Playbook; this operation renames or redescribes the Playbook item.

Choose Fabric 927 when: the name or description belongs to a section.
