---
plane: Fabric
spotultra_id: "847"
operation_id: Items_CreateShareSubscription
capability: shares/share-subscription/create
method: POST
path: /v1/workspaces/{workspaceId}/shareSubscriptions
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 847 — Items_CreateShareSubscription

## Operation

POST `/v1/workspaces/{workspaceId}/shareSubscriptions` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates a Share Subscription in a workspace from a producer's invitation URL, binding the workspace to that producer's share.

The body needs `displayName` and `creationPayload.invitationUrl`, and can include `description` (up to 256 characters), `folderId` (workspace root if omitted) and `sensitivityLabelSettings`.

## What it returns or changes

Creates the subscription. A 201 response returns it with the common item fields (`id`, `logicalId`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`) and `properties`: `status` (`Pending`, `Active`, `Revoked` or `Expired`), `producerTenantDetails` (the producer tenant's id, display name and verified domain name) and `shareVersion` (the producer content version last synchronized, null until the first synchronization). The call is long-running: a 202 means provisioning is in progress and gives `Location`, `x-ms-operation-id` and `Retry-After` headers to track it.

## Who can call it and at what scope

Scoped to one workspace. The caller needs a *contributor* workspace role. Delegated scope: Item.ReadWrite.All. The tenant admin switches *Enable Share Subscription*, *Users can accept external data shares* and *Enable Share Item* must be enabled for the calling principal. Supported identities: user, service principal and managed identity.

## Limitations

The Share Subscription item is in Preview. The workspace must be on a supported Fabric capacity. Errors include `InvalidShareInvitation` (missing, malformed or unrecognised invitation URL), `ShareInvitationExpired` (expired, or the producer revoked the share), `ShareInvitationAlreadyConsumed` (a subscription was already created from it), `ItemDisplayNameAlreadyInUse` and `WorkspaceItemsLimitExceeded`. No throttling limit is stated.
