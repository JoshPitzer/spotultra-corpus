---
plane: Fabric
spotultra_id: "842"
operation_id: Items_UpdatePolicySetDefinition
capability: policy-sets/policy-set/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 842 — Items_UpdatePolicySetDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/policySets/{policySetId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Overwrites the public definition of a policy set with new definition parts.

## What it returns or changes

Called with POST. The body needs `definition` with `format` (`Beta`) and `parts`. Optional query `updateMetadata`: when true and a `.platform` part is included, the item's metadata is updated from it. It is long-running: it returns 200, or 202 while the update is in progress with operation tracking. The sensitivity label is not affected. Listed errors are `ItemNotFound`, `OperationNotSupportedForItem` and `CorruptedPayload`.

## Who can call it and at what scope

The scope is one policy set item. The caller must have read and write permissions for the policy set. The required delegated scope is Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The policy set item is in Preview. A 429 response carries a `Retry-After` header. In one development tenant, on 2026-12-23, the update of a definition was refused with `OperationNotSupportedForItem`.
