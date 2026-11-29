---
plane: PowerBI
spotultra_id: "62"
operation_id: WorkspaceInfo_GetModifiedWorkspaces
capability: tenant-inventory-audit/scanner/modified-workspaces
method: GET
path: /v1.0/myorg/admin/workspaces/modified
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 62 — WorkspaceInfo_GetModifiedWorkspaces

## 1. Building the input list for a metadata scan

A tenant administrator wants to scan every workspace in the organization for metadata but first needs the plain list of workspace IDs to submit as scan targets. This operation returns that ID list directly, without requiring a scan job of its own.

## 2. Detecting recently changed workspaces

An administrator runs a nightly job that only needs to know which workspaces changed since the previous run. Supplying `modifiedSince` with yesterday's timestamp returns only the IDs of workspaces that changed since then, rather than the full tenant list every time.

## 3. Excluding personal and inactive workspaces from an ID sweep

An administrator wants a workspace-ID sweep that skips personal "My workspace" workspaces and inactive workspaces, to focus only on active shared workspaces. Setting `excludePersonalWorkspaces` and `excludeInActiveWorkspaces` to true narrows the returned ID list accordingly.
