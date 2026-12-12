---
plane: Fabric
spotultra_id: "922"
operation_id: Groups_ListGroups
capability: playbooks/playbook/list-groups
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 922 — Groups_ListGroups

## 1. Walking a section

A script reads a section with fabric/924, lists its groups with fabric/922, and lists each group's contexts with fabric/923.

## 2. Before adding a context

fabric/925 needs the group to exist already, so a Curator checks with fabric/922 that the group is there and creates it with fabric/926 if not.

## 3. Before deleting a group

A Curator finds the group's path with fabric/922 and deletes the group with fabric/918.
