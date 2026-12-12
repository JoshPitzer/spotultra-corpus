---
plane: Fabric
spotultra_id: "888"
operation_id: Contexts_UpdateContext
capability: playbooks/playbook/update-context
method: PATCH
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 888 — Contexts_UpdateContext

## Commonly confused with

### Fabric 901 — Items_UpdatePlaybookDefinition

fabric/901 reconciles the whole section hierarchy to a supplied definition and removes sections it leaves out; this operation changes one context's summary.

Choose Fabric 901 when: you are changing the hierarchy itself.

### Fabric 886 — Items_UpdatePlaybook

fabric/886 changes the Playbook item's display name and description; this operation changes a context's summary inside a section.

Choose Fabric 886 when: the text to change belongs to the Playbook item.

### Fabric 892 — MicrosoftIQ_Retrieve

fabric/892 reads Microsoft IQ context relevant to a query, across all Playbooks the caller can see; this operation edits one stored context.

Choose Fabric 892 when: you want to query context, not edit it.
