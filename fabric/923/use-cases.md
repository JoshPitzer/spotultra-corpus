---
plane: Fabric
spotultra_id: "923"
operation_id: Groups_GetGroup
capability: playbooks/playbook/get-group
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 923 — Groups_GetGroup

## 1. Listing a group's contexts

A Curator gets the group's path from fabric/922 and lists its contexts with fabric/923, then reads one with fabric/921.

## 2. Checking before a delete

Before deleting a group with fabric/918, a script confirms with fabric/923 that `children` is empty, so the call does not need `recursive`.

## 3. Confirming a description

After updating a group's description with fabric/926, the Curator reads it back with fabric/923.
