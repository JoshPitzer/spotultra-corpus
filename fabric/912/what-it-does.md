---
plane: Fabric
spotultra_id: "912"
operation_id: Policies_Update_(beta)
capability: shares/share/update
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/sharePolicies/{sharePolicyId}/update?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 912 — Policies_Update_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/shares/{shareId}/sharePolicies/{sharePolicyId}/update?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates one policy of a Share, such as the date in its expiration policy, by policy ID; the request carries the full set of the policy's changeable fields.

The call is a POST to the policy's `update` route. The body needs `id` (equal to the `sharePolicyId` in the path) and `type` (equal to the existing policy's type); for `ShareExpiration`, `properties.expirationDateTime`, a future UTC time, is required.

## What it returns or changes

Changes the policy. It is long-running: 200 means done and carries the result, and 202 means the change is in progress, with `Location`, `x-ms-operation-id` and `Retry-After` headers to track it; the result is available when the operation completes. The 200 result is the policy, with `id`, `type` and `properties.expirationDateTime`. Each change to a share's assets, recipients or policies increments its `shareVersion`, which fabric/789 returns.

## Who can call it and at what scope

Scoped to one policy of one share in one workspace. The caller needs write permission on the share. Delegated scope: Item.ReadWrite.All. The tenant admin switch *External data sharing* must be enabled for the calling principal. Supported identities: user, service principal and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The Share item is in Preview. A 429 response carries a `Retry-After` header. A policy's type cannot be changed. An expired share's expiration cannot be changed. Errors: `InvalidExpirationDateTime`, `ShareInTerminalState` (the share has expired), `SharePolicyTypeMismatch`, `SharePolicyIdMismatch` (the body `id` differs from the path) and `SharePolicyNotFound`.
