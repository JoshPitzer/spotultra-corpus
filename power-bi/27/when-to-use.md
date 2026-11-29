---
plane: PowerBI
spotultra_id: "27"
operation_id: Datasets_GetDatasetUsersAsAdmin
capability: user-access/artifact-users/dataset
method: GET
path: /v1.0/myorg/admin/datasets/{datasetId}/users
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 27 — Datasets_GetDatasetUsersAsAdmin

## Use this when

- You're a tenant administrator and need to see exactly who — users, groups, or service principals — currently has access to a specific dataset anywhere in the tenant, whatever workspace it lives in.
- You need to confirm what access right (Read, ReadWrite, Reshare, Explore, or a combination) a particular principal holds on a tenant dataset, without needing access to that dataset yourself.
- You're investigating a dataset whose owner is unavailable or has left the organization, and need to audit who can still read, write, reshare, or explore it.
- You want to produce a tenant-wide access report for a given dataset as part of a governance or compliance review.
- You're validating that a recent sharing change on a dataset took effect by pulling the current tenant-wide list of dataset users.
- You need the Microsoft Graph identifier (`graphId`) for principals with access to a dataset, which is only exposed through this admin listing.
