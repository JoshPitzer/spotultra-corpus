---
plane: Fabric
spotultra_id: "924"
operation_id: Sections_GetSection
capability: playbooks/playbook/get-section
method: GET
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 924 — Sections_GetSection

## Use this when

- I want a section's description.
- I want to walk a Playbook's sections one level at a time.
- I need the path of a section's context root or of its child sections.
- I hold a section role but no write permission on the Playbook item, so I cannot read its definition.
