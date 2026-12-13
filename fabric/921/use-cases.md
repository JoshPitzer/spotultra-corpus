---
plane: Fabric
spotultra_id: "921"
operation_id: Contexts_GetContext
capability: playbooks/playbook/get-context
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 921 — Contexts_GetContext

## 1. Checking a reference

A Curator reads a reference context with fabric/921 to see its `itemType` and `locator`, then rewrites its summary with fabric/888.

## 2. Copying a context

A script reads a context with fabric/921 and `include=content`, and creates the same context under another group with fabric/925.

## 3. Verifying a write

After fabric/925 returns 201, the script reads the context back with fabric/921 to confirm the stored summary.
