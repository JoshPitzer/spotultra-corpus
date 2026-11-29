---
plane: PowerBI
spotultra_id: "34"
operation_id: Datasets_GetDatasetsInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/datasets
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/datasets
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 34 — Datasets_GetDatasetsInGroupAsAdmin

## Use this when

- As a tenant administrator, you need to see every dataset (semantic model) that exists in a specific workspace, without being a member of that workspace.
- You are auditing a workspace's Power BI content and need the dataset inventory as part of that audit.
- You need to check whether datasets in a workspace require an on-premises data gateway, effective identity, or row-level security roles.
- You need to see which dataflows a workspace's datasets depend on, using the `upstreamDataflows` field returned by the tenant-admin view.
- You need encryption status for datasets in a workspace by expanding the encryption information inline.
- You are narrowing down or paging through a workspace's datasets using OData filtering, top, and skip parameters as part of a larger tenant-wide sweep.
