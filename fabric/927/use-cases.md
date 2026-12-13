---
plane: Fabric
spotultra_id: "927"
operation_id: Sections_CreateOrUpdateSection
capability: playbooks/playbook/create-or-update-section
method: PUT
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 927 — Sections_CreateOrUpdateSection

## 1. Adding a section

A Curator of the parent section creates a child section with fabric/927, grants a team the `Curator` role on it with fabric/900, and adds a group with fabric/926.

## 2. Renaming a section

A Curator calls fabric/927 with the new path, `x-ms-rename-source` set to the current path, and no body. Scripts that address groups, contexts or role assignments under the section then use the new name in their paths.

## 3. One section versus the definition

fabric/901 replaces the whole hierarchy and removes any section the definition leaves out. To add one section and leave the rest as it is, a Curator uses fabric/927 instead.
