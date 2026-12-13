---
plane: Fabric
spotultra_id: "919"
operation_id: Sections_DeleteSection
capability: playbooks/playbook/delete-section
method: DELETE
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 919 — Sections_DeleteSection

## 1. Removing an empty section

A Curator reads the section with fabric/924, sees that it has no child sections and no contexts, and deletes it with fabric/919.

## 2. Removing a branch

fabric/919 returns `SectionNotEmpty`. After checking the section's children with fabric/924, the Curator calls fabric/919 again with `recursive` set to true.

## 3. One section versus the definition

Instead of reading the definition with fabric/899 and writing it back without the section with fabric/901, a Curator deletes the section directly with fabric/919 and leaves the rest of the hierarchy untouched.
