---
plane: Fabric
spotultra_id: "839"
operation_id: Items_GetPolicySetDefinition
capability: policy-sets/policy-set/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 839 — Items_GetPolicySetDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/policySets/{policySetId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the public definition of a policy set: its content as definition parts, suitable for export or source control.

## What it returns or changes

Called with POST. Optional query `format` (supported value `Beta`). It is long-running: it returns 200 with `definition` (`format` and `parts`, each with `path`, `payload` and `payloadType`), or 202 while the definition is being retrieved, with operation tracking that ends in the 200 result. The sensitivity label is not part of the definition. Listed errors are `ItemNotFound` and `OperationNotSupportedForItem`.

## Who can call it and at what scope

The scope is one policy set item. The caller must have read and write permissions for the policy set. The required delegated scope is Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The policy set item is in Preview. For a policy set protected by an encrypted sensitivity label, the caller needs usage rights that allow removing the label. A 429 response carries a `Retry-After` header. In one development tenant, on 2026-12-23, every read of a definition was refused with `OperationNotSupportedForItem`.
