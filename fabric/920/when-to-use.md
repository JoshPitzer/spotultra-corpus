---
plane: Fabric
spotultra_id: "920"
operation_id: Contexts_GetContextContent
capability: playbooks/playbook/get-context-content
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 920 — Contexts_GetContextContent

## Use this when

- I want to download the document stored in a Playbook context.
- I want a context's stored package as a file rather than base64 inside JSON.
- I need to check what an uploaded context actually contains.
- I want to keep a copy of a context's uploaded content.
