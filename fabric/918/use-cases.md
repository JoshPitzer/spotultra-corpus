---
plane: Fabric
spotultra_id: "918"
operation_id: Groups_DeleteGroup
capability: playbooks/playbook/delete-group
method: DELETE
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 918 — Groups_DeleteGroup

## 1. Removing an empty group

A Curator lists the section's groups with fabric/922, checks with fabric/923 that the group holds no contexts, and deletes it with fabric/918.

## 2. Removing a group and its contexts

fabric/918 returns `SectionGroupNotEmpty`. The Curator reviews the group's contexts with fabric/923 and calls fabric/918 again with `recursive` set to true.

## 3. Renaming instead of deleting

A group only needs a new name. Instead of deleting it with fabric/918 and recreating its contexts, the Curator renames it with fabric/926 and the `x-ms-rename-source` header.
