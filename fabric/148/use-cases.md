---
plane: Fabric
spotultra_id: "148"
operation_id: Items_CreateAppBackend
capability: apps/app-backends/create
method: POST
path: /v1/workspaces/{workspaceId}/appBackends
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 148 — Items_CreateAppBackend

## 1. Standing up a new AppBackend for a workspace

A team is building out a new app and wants an AppBackend item created in their workspace with a clear display name and description so it's easy to identify later. Creating an AppBackend produces the new item and returns its generated ID.

## 2. Organizing new items into a folder from the start

A workspace uses folders to separate items by project, and a new AppBackend needs to land directly in the right project folder rather than the workspace root. Supplying a folder ID on creation places the new AppBackend where it belongs immediately.

## 3. Applying a sensitivity label at creation time

A team subject to data-handling policy wants any new AppBackend to carry the correct sensitivity label from the moment it exists, rather than adding one afterward. Supplying sensitivity label settings on creation applies the label as part of provisioning.
