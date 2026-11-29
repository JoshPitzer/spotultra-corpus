---
plane: Fabric
spotultra_id: "171"
operation_id: Items_UpdateCopyJob
capability: data-factory/copy-job/update
method: PATCH
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 171 — Items_UpdateCopyJob

## 1. Renaming a copy job after a project restructure

A team reorganizes its data ingestion projects and wants a specific copy job's display name to reflect the new project name. They already know the copy job's workspace and item ID, so they update just its displayName so it shows up correctly to everyone browsing the workspace.

## 2. Documenting a copy job's purpose for teammates

A copy job was created quickly without a description, and other workspace members are unsure what it does. An administrator adds a clear description explaining what data it moves and why, so future readers understand its role without having to open its definition.

## 3. Fixing a naming mistake

Someone notices a copy job's display name has a typo or no longer matches the naming convention used by the rest of the workspace. They send an update request with the corrected displayName so the item's metadata is accurate going forward.
