---
plane: Fabric
spotultra_id: "151"
operation_id: Items_UpdateAppBackend
capability: apps/app-backends/update
method: PATCH
path: /v1/workspaces/{workspaceId}/appBackends/{appBackendId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 151 — Items_UpdateAppBackend

## 1. Renaming an AppBackend

A team reorganizes their naming convention and needs an existing AppBackend renamed to match, without losing its ID or recreating it. Updating the AppBackend's display name changes it in place.

## 2. Correcting a description

An AppBackend's description was written hastily and no longer reflects what it's used for. Updating the AppBackend's description replaces the old text with the corrected one.

## 3. Refreshing both name and description together

After a project's scope changes, an admin wants an AppBackend's display name and description both updated to reflect the new purpose in a single call. Updating the AppBackend with new values for both fields applies the change at once.
