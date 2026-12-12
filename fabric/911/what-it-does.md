---
plane: Fabric
spotultra_id: "911"
operation_id: Policies_Bulk_Remove_(beta)
capability: shares/share/bulk-remove
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/sharePolicies/bulkRemove?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 911 — Policies_Bulk_Remove_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/shares/{shareId}/sharePolicies/bulkRemove?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Removes one or more policies from a Share, identified by policy ID; assets are removed with fabric/906 and recipients with fabric/909.

The body needs `sharePolicyIds`, at least one policy ID, as fabric/879 returns them.

## What it returns or changes

Removes the policies from the share. It is long-running: 200 means done, with no body, and 202 means the change is in progress, with `Location`, `x-ms-operation-id` and `Retry-After` headers to track it. Each change to a share's assets, recipients or policies increments its `shareVersion`, which fabric/789 returns. The spec copy does not say what removing a share's expiration policy does to its `shareStatus`.

## Who can call it and at what scope

Scoped to one share in one workspace. The caller needs write permission on the share; no reshare permission is required. Delegated scope: Item.ReadWrite.All. The tenant admin switch *External data sharing* must be enabled for the calling principal. Supported identities: user, service principal and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The Share item is in Preview. A 429 response carries a `Retry-After` header. Errors: `SharePolicyNotFound` (an ID does not match a policy on the share) and `ItemNotFound` (no such share).
