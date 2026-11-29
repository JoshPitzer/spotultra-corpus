---
plane: Fabric
spotultra_id: "265"
operation_id: Items_Publish_Environment_(beta)
capability: spark/environment/publish
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=true
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 265 — Items_Publish_Environment_(beta)

## 1. Keeping legacy automation working ahead of migration

An existing automation script was written against the beta publish contract and passes `beta=true` on every call. Continuing to call this operation lets that script keep publishing environment changes as expected until it can be migrated to the stable release contract.

## 2. Publishing changes for a script that still uses the legacy `preview` parameter

An older integration still sends the legacy `preview` query parameter instead of `beta`. Because this beta contract treats `preview` as a backward-compatible alias for `beta`, calling this operation continues to trigger the publish correctly without code changes.

## 3. Evaluating publish behavior before adopting the stable contract

A team preparing to migrate off the beta publish API wants to compare its synchronous `200 OK` behavior against the stable contract's long-running-operation pattern. Calling this operation in a test workspace lets them observe the beta response shape directly.
