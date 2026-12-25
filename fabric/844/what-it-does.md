---
plane: Fabric
spotultra_id: "844"
operation_id: Items_CreateShare
capability: shares/share/create
method: POST
path: /v1/workspaces/{workspaceId}/shares
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 844 — Items_CreateShare

## Operation

POST `/v1/workspaces/{workspaceId}/shares` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates a Share item in a workspace, optionally with a definition that sets its assets, recipients and policies.

The body needs `displayName` and can include `description` (up to 256 characters), `folderId` (workspace root if omitted), `sensitivityLabelSettings` and `definition.parts` (each with `path`, a Base64 `payload` and `payloadType` `InlineBase64`).

## What it returns or changes

Creates the share. A 201 response returns the new share with the common item fields (`id`, `logicalId`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`) and `properties`: `invitationUrl` (generated once the share has content, so it may be missing on a new empty share), `shareStatus` (`Active` or `Expired`) and `shareVersion` (a zero-padded revision starting at `0001` that increases whenever assets, recipients or policies change). When a definition is supplied the call can be long-running: a 202 response means provisioning is in progress and gives `Location`, `x-ms-operation-id` and `Retry-After` headers to track it.

## Who can call it and at what scope

Scoped to one workspace. The caller needs a *contributor* workspace role. Delegated scope: Item.ReadWrite.All. Supported identities: user, service principal and managed identity.

## Limitations

The Share item is in Preview. The workspace must be on a supported Fabric capacity. Errors include `InvalidItemDisplayName`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`, `ShareAssetNotFound` and `InvalidShareRecipient`. No throttling limit is stated. A definition needs at least one asset and one recipient: without either the create is refused with `VALIDATION_ERROR`.
