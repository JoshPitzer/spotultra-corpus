---
plane: Fabric
spotultra_id: "911"
operation_id: Policies_Bulk_Remove_(beta)
capability: shares/share/bulk-remove
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/sharePolicies/bulkRemove?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 911 — Policies_Bulk_Remove_(beta)

## 1. Removing an expiration

A short-term share becomes permanent. The producer reads the `ShareExpiration` policy ID with fabric/879 and removes it with this operation.

## 2. Replacing a policy

An engineer removes an expiration policy with this operation and adds a new one with fabric/910; changing the date with fabric/912 would do the same in one call.

## 3. Handling an unknown ID

A call fails with `SharePolicyNotFound` because the ID came from another share. The engineer lists this share's policies with fabric/879 and retries with the right ID.
