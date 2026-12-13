---
plane: Fabric
spotultra_id: "866"
operation_id: Items_ListPlaybooks
capability: playbooks/playbook/list-playbooks
method: GET
path: /v1/workspaces/{workspaceId}/playbooks
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 866 — Items_ListPlaybooks

## 1. Finding a Playbook's ID

An engineer lists Playbooks with fabric/866, picks the one with the right `displayName`, and uses its `id` with fabric/867 or fabric/899.

## 2. Listing one folder

A team keeps Playbooks in a folder; a script calls fabric/866 with `rootFolderId` set to that folder and `recursive` set to false.

## 3. Inventory and export

An admin lists Playbooks with fabric/866 and reads each one's section hierarchy with fabric/899 for review.
