---
plane: Fabric
spotultra_id: "790"
operation_id: Items_ListShareSubscriptions
capability: shares/share-subscription/list
method: GET
path: /v1/workspaces/{workspaceId}/shareSubscriptions
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 790 — Items_ListShareSubscriptions

## Operation

GET `/v1/workspaces/{workspaceId}/shareSubscriptions` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the Share Subscription items in a workspace.

By default it includes subscriptions in nested folders; set `recursive` to false to list only one folder, and `rootFolderId` to start from a folder other than the workspace root.

## What it returns or changes

A read. The response `value` is an array of subscriptions, each with the common item fields (`id`, `logicalId`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`) and `properties`: `status` (`Pending`, `Active`, `Revoked` or `Expired`), `producerTenantDetails` (the producer tenant's id, display name and verified domain name) and `shareVersion` (the producer content version last synchronized, null until the first synchronization). `producerTenantDetails` is left out of list results and returned only by fabric/791. The list is paged: when `continuationToken` or `continuationUri` is returned, pass the token as `continuationToken` for the next page.

## Who can call it and at what scope

Scoped to one workspace. The caller needs a *viewer* workspace role. Delegated scopes: Workspace.Read.All or Workspace.ReadWrite.All. The tenant admin switches *Enable Share Subscription*, *Users can accept external data shares* and *Enable Share Item* must be enabled for the calling principal. Supported identities: user, service principal and managed identity.

## Limitations

The Share Subscription item is in Preview. No throttling limit is stated.
