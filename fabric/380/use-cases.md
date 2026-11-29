---
plane: Fabric
spotultra_id: "380"
operation_id: OneLakeShortcuts_DeleteShortcut
capability: onelake/shortcuts/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts/{shortcutPath}/{shortcutName}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 380 — OneLakeShortcuts_DeleteShortcut

## 1. Removing a shortcut to a retired data source

A team decommissions an external ADLS Gen2 account that a lakehouse used to reference through a shortcut. Deleting the shortcut removes the now-dead reference from the item without affecting whatever remains in the ADLS Gen2 account.

## 2. Cleaning up a misconfigured shortcut

An engineer notices a shortcut was created with the wrong name or in the wrong folder of a lakehouse. Deleting the incorrect shortcut clears it out of the item so a corrected one can be created in its place.

## 3. Severing a reference after a target has moved

Data that a shortcut pointed to has been relocated to a different location, and a new shortcut has already been created at the new location. Deleting the old shortcut removes the stale reference while leaving the original target data exactly as it was.
