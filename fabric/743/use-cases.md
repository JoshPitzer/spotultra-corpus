---
plane: Fabric
spotultra_id: "743"
operation_id: Items_DeleteShare
capability: shares/share/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/shares/{shareId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 743 — Items_DeleteShare

## 1. Retiring a share

A producer team stops offering a data set. They list the workspace shares with fabric/788, confirm the right one with fabric/789, and delete it with this operation.

## 2. Cleaning up after testing

A test run created several shares. A cleanup script lists shares with fabric/788, picks those whose display names start with the test prefix, and calls this operation for each.

## 3. Replacing a share

Rather than editing a badly configured share, an engineer exports its definition with fabric/845 for reference, deletes the share with this operation, and creates a new one with fabric/844.
