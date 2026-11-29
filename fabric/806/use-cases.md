---
plane: Fabric
spotultra_id: "806"
operation_id: Items_UpdateShare
capability: shares/share/update
method: PATCH
path: /v1/workspaces/{workspaceId}/shares/{shareId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 806 — Items_UpdateShare

## 1. Renaming a share

A producer renames a share to follow a new naming convention by calling this operation with a new `displayName`, and checks the returned share.

## 2. Labelling a share

A compliance review requires a label on every share. A script lists shares with fabric/788 and calls this operation on each with `sensitivityLabelSettings`, using `Ignore` so a share that cannot take the label does not stop the run.

## 3. Clarifying a description

Consumers are unsure what a share contains. The owner calls this operation with a clearer `description`, leaving the share's content untouched.
