---
plane: Fabric
spotultra_id: "924"
operation_id: Sections_GetSection
capability: playbooks/playbook/get-section
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 924 — Sections_GetSection

## 1. Walking the tree

A script reads a section with fabric/924, follows each `section` child with fabric/924 again, and lists each section's groups with fabric/922.

## 2. Browsing with a section role

An agent's service principal has the `User` role on a section but no write permission on the Playbook item, so fabric/899 is not open to it; it browses the sections it can see with fabric/924.

## 3. Confirming a change

After updating a section's description with fabric/927, a Curator reads it back with fabric/924.
