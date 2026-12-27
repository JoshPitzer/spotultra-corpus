---
plane: Fabric
spotultra_id: "899"
operation_id: Items_GetPlaybookDefinition
capability: playbooks/playbook/get-playbook-definition
method: POST
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 899 — Items_GetPlaybookDefinition

## Commonly confused with

### Fabric 867 — Items_GetPlaybook

fabric/867 returns item properties only; this operation returns the section hierarchy.

Choose Fabric 867 when: you only need properties such as name or logical ID.

### Fabric 365 — Items_GetItemDefinition

fabric/365 is the generic get definition for any item type; this operation is the Playbook specific route.

Choose Fabric 365 when: you are working with generic item IDs.

### Fabric 716 — Items_GetPlanDefinition

fabric/716 returns the definition of a Plan item (item type `Plan`), a different item type with a similar name.

Choose Fabric 716 when: the item is a Plan.

### Fabric 924 — Sections_GetSection

fabric/924 returns one section's description and immediate children and needs only a section role; this operation returns the whole hierarchy and needs read and write permissions on the Playbook.

Choose Fabric 924 when: you want one section, or have only a section role.
