---
plane: Fabric
spotultra_id: "888"
operation_id: Contexts_UpdateContext
capability: playbooks/playbook/update-context
method: PATCH
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 888 — Contexts_UpdateContext

## Use this when

- A context's summary is out of date and I want to rewrite it.
- I want to change how a context is described without uploading its content again.
- I want to fix a typo in one context summary without sending the whole Playbook definition.
- I curate a section and maintain the summaries of its contexts.
