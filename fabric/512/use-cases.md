---
plane: Fabric
spotultra_id: "512"
operation_id: Items_UpdateNotebook
capability: notebook/notebook/update
method: PATCH
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 512 — Items_UpdateNotebook

## 1. Renaming a notebook after a project changes scope

A notebook named after an early-stage project needs a new display name once the project is renamed, without touching anything else about the notebook. Updating just the `displayName` accomplishes that.

## 2. Correcting an outdated description

A notebook's description no longer reflects what the notebook actually does, and a maintainer wants to fix that description without altering the notebook's content. Updating the `description` field corrects it in place.

## 3. Standardizing display names across a workspace

An administrator applying a naming convention across a workspace's notebooks updates each notebook's `displayName` to match the new standard, one notebook at a time, by ID. This operation is the way to change each name without recreating the notebooks.
