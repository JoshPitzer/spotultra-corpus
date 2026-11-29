---
plane: PowerBI
spotultra_id: "61"
operation_id: WorkspaceInfo_PostWorkspaceInfo
capability: tenant-inventory-audit/scanner/post-workspace-info
method: POST
path: /v1.0/myorg/admin/workspaces/getInfo
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 61 — WorkspaceInfo_PostWorkspaceInfo

## Use this when

- As a tenant administrator, you need deep metadata — dataset schemas, DAX and Mashup expressions, lineage, data source details, or item-level user access — for a batch of up to 100 workspaces, and are ready to start a scan job for them.
- You are building a tenant-wide data catalog or lineage map and need to kick off metadata collection across many workspaces at once rather than workspace by workspace.
- You need dataset table, column, and measure schema information, and have already enabled tenant metadata scanning so that scan-level data is actually returned.
- You want to capture which data sources a set of workspaces depend on, including data source details, for a governance or compliance review.
- You have a list of workspace IDs — for example gathered from a workspace-ID listing operation — and now want to trigger the metadata scan that will describe their full contents.
