---
plane: PowerBI
spotultra_id: "62"
operation_id: WorkspaceInfo_GetModifiedWorkspaces
capability: tenant-inventory-audit/scanner/modified-workspaces
method: GET
path: /v1.0/myorg/admin/workspaces/modified
host: api.powerbi.com
is_write: false
document: search-terms
---

# PowerBI 62 — WorkspaceInfo_GetModifiedWorkspaces

## Search terms

1. list all workspace IDs in the tenant
2. find workspaces modified since a given date
3. get changed workspaces for incremental scanning
4. tenant-wide list of workspace object IDs
5. detect recently changed workspaces as an administrator
6. exclude personal or inactive workspaces from ID list
7. workspace IDs for feeding a metadata scan
8. lightweight workspace ID enumeration, no metadata
9. what workspaces changed in the last day
10. admin list of modified workspace IDs
