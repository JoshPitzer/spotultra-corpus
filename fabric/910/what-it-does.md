---
plane: Fabric
spotultra_id: "910"
operation_id: Policies_Bulk_Add_(beta)
capability: shares/share/bulk-add
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/sharePolicies/bulkAdd?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 910 — Policies_Bulk_Add_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/shares/{shareId}/sharePolicies/bulkAdd?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Adds one or more policies, such as an expiration, to a Share; the service assigns each policy an ID. Assets are added with fabric/905 and recipients with fabric/908.

The body needs `sharePolicies`, at least one, each with a `type`; the only type defined is `ShareExpiration`, which needs `properties.expirationDateTime`, a future UTC time.

## What it returns or changes

Adds the policies to the share. It is long-running: 200 means done and carries the result, and 202 means the change is in progress, with `Location`, `x-ms-operation-id` and `Retry-After` headers to track it; the result is available when the operation completes. The 200 result is a `value` list of share policies, each with `id` (assigned by the service) and `type`; the only type today is `ShareExpiration`, whose `properties.expirationDateTime` is the UTC time at which the share expires. Each change to a share's assets, recipients or policies increments its `shareVersion`, which fabric/789 returns.

## Who can call it and at what scope

Scoped to one share in one workspace. The caller needs write permission on the share; no reshare permission is required. Delegated scope: Item.ReadWrite.All. The tenant admin switch *External data sharing* must be enabled for the calling principal. Supported identities: user, service principal and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The Share item is in Preview. A 429 response carries a `Retry-After` header. Errors: `InvalidExpirationDateTime` (not a future UTC time), `ShareInTerminalState` (the share has expired and its expiration policy cannot be changed) and `ItemNotFound` (no such share).
