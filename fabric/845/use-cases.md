---
plane: Fabric
spotultra_id: "845"
operation_id: Items_GetShareDefinition
capability: shares/share/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 845 — Items_GetShareDefinition

## 1. Reviewing who receives a share

An auditor calls this operation, waits on fabric/91 if it returns 202, reads the result with fabric/92, and decodes the parts to list the share's recipients and policies.

## 2. Editing a definition safely

An engineer exports the definition with this operation, edits the recipient list, and writes it back with fabric/846.

## 3. Cloning a share

To set up the same offer elsewhere, a team takes the parts from this operation and passes them to fabric/844 in another workspace.
