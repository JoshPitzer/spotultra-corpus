---
plane: Fabric
spotultra_id: "755"
operation_id: SurgeProtection_ListBlockedActors
capability: capacities/surge-protection/list-blocked-actors
method: GET
path: /v1/capacities/{capacityId}/surgeProtection/blockedActors
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 755 — SurgeProtection_ListBlockedActors

## Operation

GET `/v1/capacities/{capacityId}/surgeProtection/blockedActors` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the blocked actors on a Fabric capacity: the workspaces whose background operations are rejected regardless of capacity utilization.

## What it returns or changes

This is a read operation and changes nothing. The 200 response has a `value` array of blocked actors, each with `id`, `actorDetails` (`actorType`, currently `Workspace`, and `workspaceId`) and `expirationPolicy` (`policyType` `NeverExpire`, or `ExpireAfterDate` with `expireAfterDateTime` in UTC). `continuationToken` and `continuationUri` appear when more pages remain. Entries whose `expireAfterDateTime` has passed may still appear until a background clean-up job removes them, but they are no longer enforced.

## Who can call it and at what scope

The call is scoped to one capacity. The caller must be a capacity admin. Delegated scopes: Capacity.Read.All or Capacity.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

The API is paginated. Each capacity can hold at most 1,000 surge-protection items in total across blocked actors, mission critical actors and detection rules. A 429 response carries a `Retry-After` header. The documented error `InvalidContinuationToken` means the continuation token is invalid or expired. No preview status is stated.
