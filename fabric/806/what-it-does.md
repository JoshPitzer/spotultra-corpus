---
plane: Fabric
spotultra_id: "806"
operation_id: Items_UpdateShare
capability: shares/share/update
method: PATCH
path: /v1/workspaces/{workspaceId}/shares/{shareId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 806 — Items_UpdateShare

## Operation

PATCH `/v1/workspaces/{workspaceId}/shares/{shareId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates a Share item's display name, description or sensitivity label.

The body takes optional `displayName`, `description` (up to 256 characters) and `sensitivityLabelSettings` (`labelId` and `sensitivityLabelApplyStrategy`, `ApplyOrFail` by default or `Ignore`). It does not change assets, recipients or policies.

## What it returns or changes

Changes the share's metadata and returns 200 with the updated share: the common item fields (`id`, `logicalId`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`) and `properties`: `invitationUrl` (generated once the share has content, so it may be missing on a new empty share), `shareStatus` (`Active` or `Expired`) and `shareVersion` (a zero-padded revision starting at `0001` that increases whenever assets, recipients or policies change).

## Who can call it and at what scope

Scoped to one share in one workspace. The caller needs read and write permission on the share. Delegated scope: Item.ReadWrite.All. Supported identities: user, service principal and managed identity.

## Limitations

The Share item is in Preview. Errors include `InvalidItemDisplayName`, `ItemDisplayNameAlreadyInUse` and `ItemNotFound`. No throttling limit is stated.
