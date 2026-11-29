---
plane: Fabric
spotultra_id: "381"
operation_id: OneLakeShortcuts_GetShortcut
capability: onelake/shortcuts/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/{shortcutPath}/{shortcutName}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 381 — OneLakeShortcuts_GetShortcut

## 1. Verifying a shortcut's target after creation

An engineer just created a shortcut and wants to confirm it points to the right storage location and account before other workloads start relying on it. Getting the shortcut by its path and name returns its target details for confirmation.

## 2. Checking a shortcut's transform settings

A shortcut applies a CSV-to-Delta transform, and someone needs to know exactly how it's configured — whether it includes subfolders, what delimiter it uses — before troubleshooting a data quality issue downstream. Fetching the shortcut by path and name returns its transform configuration.

## 3. Confirming a shortcut's connection before reuse

A team wants to reuse a shortcut's connection details to set up a similar shortcut elsewhere, and needs to see exactly which connection ID and location the existing shortcut uses. Retrieving the specific shortcut by name and path returns those target properties.
