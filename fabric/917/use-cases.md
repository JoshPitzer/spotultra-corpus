---
plane: Fabric
spotultra_id: "917"
operation_id: Contexts_DeleteContext
capability: playbooks/playbook/delete-context
method: DELETE
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 917 — Contexts_DeleteContext

## 1. Removing an outdated document

A Curator lists the contexts of a group with fabric/923, finds the outdated document by its path, and deletes that context with fabric/917.

## 2. Moving a context to another group

The spec copy defines no move for contexts. A Curator reads the context with fabric/921 and `include=content`, creates it under the other group's path with fabric/925, and deletes the original with fabric/917.

## 3. One context versus the group

Every context in a group should go. Instead of deleting them one by one with fabric/917, the Curator deletes the group with fabric/918 and `recursive` set to true.
