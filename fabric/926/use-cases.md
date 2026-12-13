---
plane: Fabric
spotultra_id: "926"
operation_id: Groups_CreateOrUpdateGroup
capability: playbooks/playbook/create-or-update-group
method: PUT
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 926 — Groups_CreateOrUpdateGroup

## 1. Preparing for contexts

A Curator creates a group with fabric/926 and then adds contexts to it with fabric/925, which needs the group to exist.

## 2. Renaming a group

A Curator calls fabric/926 with the new path, `x-ms-rename-source` set to the current path, and no body; the call returns 201. Context paths under the group now use the new name.

## 3. Keeping the description

A script that updates groups always sends `description`, because leaving it out of an update resets the description to an empty string, as fabric/923 would then show.
