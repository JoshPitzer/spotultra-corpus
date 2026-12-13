---
plane: Fabric
spotultra_id: "901"
operation_id: Items_UpdatePlaybookDefinition
capability: playbooks/playbook/update-playbook-definition
method: POST
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 901 — Items_UpdatePlaybookDefinition

## Commonly confused with

### Fabric 886 — Items_UpdatePlaybook

fabric/886 changes only the Playbook's name and description; this operation replaces its sections.

Choose Fabric 886 when: you only need to rename or redescribe.

### Fabric 888 — Contexts_UpdateContext

fabric/888 changes the summary of one context and leaves everything else as it is; this operation rewrites the whole hierarchy.

Choose Fabric 888 when: only one context summary should change.

### Fabric 898 — Items_CreatePlaybook

fabric/898 creates a new Playbook; this operation changes one that exists.

Choose Fabric 898 when: the Playbook does not exist yet.

### Fabric 383 — Items_UpdateItemDefinition

fabric/383 is the generic update definition for any item type; this operation is the Playbook specific route.

Choose Fabric 383 when: you are working with generic item IDs.

### Fabric 927 — Sections_CreateOrUpdateSection

fabric/927 creates, updates or renames one section and leaves the rest of the hierarchy as it is; this operation replaces the whole hierarchy.

Choose Fabric 927 when: only one section should be added or changed.

### Fabric 919 — Sections_DeleteSection

fabric/919 deletes one named section; this operation removes every section the definition leaves out.

Choose Fabric 919 when: only one section should go.
