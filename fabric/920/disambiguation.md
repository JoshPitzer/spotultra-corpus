---
plane: Fabric
spotultra_id: "920"
operation_id: Contexts_GetContextContent
capability: playbooks/playbook/get-context-content
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 920 — Contexts_GetContextContent

## Commonly confused with

### Fabric 921 — Contexts_GetContext

Same GET route: `resource=context` selects fabric/921, which returns the context as JSON (summary, reference, and with `include=content` the package as base64); this operation, selected by `resource=content`, returns only the package as a file.

Choose Fabric 921 when: you need the summary or reference, or want the content inside JSON.

### Fabric 923 — Groups_GetGroup

Same GET route: `resource=group` selects fabric/923, which lists the contexts of a group by path; this operation downloads one context's content.

Choose Fabric 923 when: you need to find the context's path first.

### Fabric 899 — Items_GetPlaybookDefinition

fabric/899 returns the Playbook's whole section hierarchy as a definition; this operation returns the uploaded content of one context.

Choose Fabric 899 when: you want the hierarchy of the whole Playbook.
