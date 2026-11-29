---
plane: Fabric
spotultra_id: "111"
operation_id: Workspaces_DeleteWorkspace
capability: workspaces-folders/workspaces/delete
method: DELETE
path: /v1/workspaces/{workspaceId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 111 — Workspaces_DeleteWorkspace

## 1. Retiring a finished project workspace

A team wrapped up a data project and the Fabric workspace that held its pipelines, lakehouses, and reports is no longer needed. The workspace admin deletes the workspace outright so it and everything inside it stop consuming capacity and cluttering the workspace list.

## 2. Tearing down a temporary test workspace

An engineer spun up a Fabric workspace to try out a new item type or pipeline design and is done experimenting. Rather than manually deleting each item, they delete the whole workspace in one call, removing the test environment and its contents together.

## 3. Cleaning up during team offboarding

A team is being disbanded or its solution is being retired, and the workspace it used is no longer owned by anyone. An administrator with admin rights on that workspace deletes it as part of the offboarding cleanup, removing the workspace and its items from the tenant.
