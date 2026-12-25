---
plane: Fabric
spotultra_id: "899"
operation_id: Items_GetPlaybookDefinition
capability: playbooks/playbook/get-playbook-definition
method: POST
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 899 — Items_GetPlaybookDefinition

## 1. Edit and write back

An engineer reads the definition with fabric/899, adds a section to the `definition.json` part, and sends the complete definition back with fabric/901.

## 2. Copying to another workspace

A script reads the definition with fabric/899 and creates a Playbook from it elsewhere with fabric/898.

## 3. Finding a section path

Before granting a role with fabric/900, a Curator reads the hierarchy with fabric/899 to get the section's full path.
