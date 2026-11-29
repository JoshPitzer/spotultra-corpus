---
plane: PowerBI
spotultra_id: "151"
operation_id: Dataflows_DeleteDataflow
capability: dataflows/dataflows/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 151 — Dataflows_DeleteDataflow

## 1. Cleaning up a retired data prep process

A team retires a data source and no longer needs the dataflow that used to prepare it, so they delete the dataflow to remove its entry, definition file, and model from the workspace.

## 2. Removing a duplicate dataflow created by mistake

Someone accidentally created a second copy of a dataflow in the same workspace, so the duplicate is deleted to keep the workspace's dataflow list clean.

## 3. Decommissioning a workspace's data prep assets

As part of shutting down a project, an administrator removes each dataflow the project used, deleting them one at a time by workspace and dataflow ID.
