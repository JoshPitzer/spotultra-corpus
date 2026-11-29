---
plane: Fabric
spotultra_id: "741"
operation_id: Items_DeletePolicySet
capability: policy-sets/policy-set/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/policySets/{policySetId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 741 — Items_DeletePolicySet

## Operation

DELETE `/v1/workspaces/{workspaceId}/policySets/{policySetId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Deletes a policy set item from a workspace.

## What it returns or changes

A write call that removes the policy set identified by `policySetId` in the workspace. Success returns 200 with no body. The listed error code is `ItemNotFound`.

## Who can call it and at what scope

The effect is on one policy set item in one workspace. The caller must have write permissions for the policy set. The required delegated scope is Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The policy set item is in Preview. A 429 response carries a `Retry-After` header. No other limitations are stated.
