---
plane: Fabric
spotultra_id: "898"
operation_id: Items_CreatePlaybook
capability: playbooks/playbook/create-playbook
method: POST
path: /v1/workspaces/{workspaceId}/playbooks
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 898 — Items_CreatePlaybook

## 1. Starting empty

A team creates an empty Playbook with fabric/898 and a definition whose `sections` list is empty, then defines its sections with fabric/901 and grants Curators with fabric/900.

## 2. Copying a Playbook

A script reads a Playbook's definition with fabric/899 and creates a Playbook from it in another workspace with fabric/898.

## 3. Following provisioning

fabric/898 returns 202; the script polls fabric/91 until the operation succeeds, takes the created item from fabric/92, and reads it with fabric/867.
