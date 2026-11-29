---
plane: PowerBI
spotultra_id: "25"
operation_id: Datasets_GetDatasetsAsAdmin
capability: tenant-inventory-audit/admin-datasets/list
method: GET
path: /v1.0/myorg/admin/datasets
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 25 — Datasets_GetDatasetsAsAdmin

## Use this when

- You're a tenant administrator and need a complete inventory of every dataset across the whole organization, not just the ones you personally have access to.
- You need to know who configured each dataset in the tenant, using the `configuredBy` field, as part of an ownership review.
- You want to identify which datasets require an on-premises gateway or an effective identity across the tenant, for a governance or security review.
- You need to find datasets that can be shared with external users in their own tenant, using the `isInPlaceSharingEnabled` field.
- You need to page through a very large tenant-wide dataset list using `$top` and `$skip`.
- You want to narrow the tenant-wide dataset list to a subset using an OData `$filter` condition, for example by workspace.
