---
plane: Fabric
spotultra_id: "910"
operation_id: Policies_Bulk_Add_(beta)
capability: shares/share/bulk-add
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/sharePolicies/bulkAdd?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 910 — Policies_Bulk_Add_(beta)

## 1. Time-limiting a share

A producer shares data for a three-month project and adds a `ShareExpiration` policy ending on the project's last day.

## 2. Closing an open-ended share

A governance script finds with fabric/879 that a share has no expiration policy and adds one with this operation.

## 3. Rejected date

A call fails with `InvalidExpirationDateTime` because the date was given in local time and had already passed in UTC; the caller converts it to UTC and retries.
