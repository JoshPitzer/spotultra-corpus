---
plane: Fabric
spotultra_id: "378"
operation_id: OneLakeShortcuts_CreateShortcut
capability: onelake/shortcuts/create
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 378 — OneLakeShortcuts_CreateShortcut

## 1. Pointing a lakehouse at data in another lakehouse

A data engineer wants a lakehouse's Tables folder to expose a table that actually lives in another lakehouse, without duplicating the data. Creating a shortcut with an internal OneLake target adds a reference to that table inside the item.

## 2. Connecting a Fabric item to an external data lake

A team stores raw files in an ADLS Gen2 account and wants a lakehouse's Files folder to surface that data for Fabric workloads to read. Creating a shortcut with an ADLS Gen2 target gives the item access to that external location.

## 3. Overwriting an existing shortcut with a corrected target

A shortcut was created pointing at the wrong S3 bucket, and someone needs to fix it in place at the same name and path. Creating the shortcut again with `shortcutConflictPolicy` set to overwrite the existing one updates it to the corrected target.
