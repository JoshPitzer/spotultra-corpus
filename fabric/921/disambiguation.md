---
plane: Fabric
spotultra_id: "921"
operation_id: Contexts_GetContext
capability: playbooks/playbook/get-context
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 921 — Contexts_GetContext

## Commonly confused with

### Fabric 920 — Contexts_GetContextContent

Same GET route: `resource=content` selects fabric/920, which returns only the stored package, as a file; this operation, selected by `resource=context`, returns the context as JSON.

Choose Fabric 920 when: you want to download the content as a file.

### Fabric 923 — Groups_GetGroup

Same GET route: `resource=group` selects fabric/923, which returns a group's description and the paths of its contexts; this operation returns one context.

Choose Fabric 923 when: you need the list of contexts in a group.

### Fabric 888 — Contexts_UpdateContext

fabric/888 replaces a context's summary; this operation reads it.

Choose Fabric 888 when: you want to change the summary.

### Fabric 892 — MicrosoftIQ_Retrieve

fabric/892 returns the Microsoft IQ context most relevant to a query, across every Playbook the caller can see; this operation reads one stored context by its path.

Choose Fabric 892 when: you have a question, not a context path.
