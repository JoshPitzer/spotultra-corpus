---
plane: Fabric
spotultra_id: "789"
operation_id: Items_GetShare
capability: shares/share/get
method: GET
path: /v1/workspaces/{workspaceId}/shares/{shareId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 789 — Items_GetShare

## Operation

GET `/v1/workspaces/{workspaceId}/shares/{shareId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Gets one Share item from a workspace, including its invitation URL, status and version.

## What it returns or changes

A read. The 200 response is a share with the common item fields (`id`, `logicalId`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`) and `properties`: `invitationUrl` (generated once the share has content, so it may be missing on a new empty share), `shareStatus` (`Active` or `Expired`) and `shareVersion` (a zero-padded revision starting at `0001` that increases whenever assets, recipients or policies change). An unknown share returns `ItemNotFound`.

## Who can call it and at what scope

Scoped to one share in one workspace. The caller needs read permission on the share. Delegated scopes: Item.Read.All or Item.ReadWrite.All. Supported identities: user, service principal and managed identity.

## Limitations

The Share item is in Preview. No throttling limit is stated.
