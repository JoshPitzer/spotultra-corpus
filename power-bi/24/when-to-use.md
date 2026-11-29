---
plane: PowerBI
spotultra_id: "24"
operation_id: Dataflows_GetDataflowUsersAsAdmin
capability: user-access/artifact-users/dataflow
method: GET
path: /v1.0/myorg/admin/dataflows/{dataflowId}/users
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 24 — Dataflows_GetDataflowUsersAsAdmin

## Use this when

- You're a tenant administrator and need to see exactly who — users, groups, or service principals — currently has access to a specific dataflow anywhere in the tenant.
- You need to confirm what access right (Read, ReadWrite, Reshare, or Owner) a particular principal holds on a tenant dataflow, without needing access to that dataflow yourself.
- You're investigating a dataflow whose owner is unavailable or has left the organization, and need to audit who can still see or modify it.
- You want to produce a tenant-wide access report for a given dataflow as part of a governance or compliance review.
- You're validating that a recent sharing change on a dataflow took effect by pulling the current tenant-wide list of dataflow users.
- You need the Microsoft Graph identifier (`graphId`) for principals with access to a dataflow, which is only exposed through this admin listing.
