---
plane: Fabric
spotultra_id: "218"
operation_id: Items_UpdateDataflow
capability: dataflows/dataflows/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 218 — Items_UpdateDataflow

## 1. Renaming a dataflow to match a new naming convention

A team adopts a clearer naming standard for its data assets, so an existing Dataflow item's display name is updated without recreating the item.

## 2. Clarifying a dataflow's purpose for other workspace members

A dataflow's original description no longer explains what it does, so its description is updated to help other workspace members understand its purpose.

## 3. Standardizing dataflow names across a workspace

An administrator renaming several dataflows to follow a consistent pattern updates each item's display name one at a time by its workspace and dataflow ID.
