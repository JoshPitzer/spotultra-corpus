---
plane: PowerBI
spotultra_id: "61"
operation_id: WorkspaceInfo_PostWorkspaceInfo
capability: tenant-inventory-audit/scanner/post-workspace-info
method: POST
path: /v1.0/myorg/admin/workspaces/getInfo
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 61 — WorkspaceInfo_PostWorkspaceInfo

## 1. Starting a metadata scan for data catalog population

A tenant administrator is populating a data catalog and needs dataset schema, lineage, and data source details for a batch of workspaces. This operation, called with `lineage`, `datasourceDetails`, and `datasetSchema` set to true, starts the scan job that will generate that metadata.

## 2. Capturing DAX and Mashup expressions for documentation

A team wants to document the DAX measures and Power Query (Mashup) expressions used across a set of semantic models. This operation, called with `datasetExpressions` set to true for the relevant workspace IDs, begins the scan that will extract those expressions, provided tenant metadata scanning is fully enabled.

## 3. Kicking off a batch scan from a known workspace-ID list

An administrator has already gathered a list of up to 100 workspace IDs that need auditing. This operation submits that list as the `workspaces` array in the request body, starting a single scan job that covers all of them at once.
