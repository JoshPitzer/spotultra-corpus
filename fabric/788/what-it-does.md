---
plane: Fabric
spotultra_id: "788"
operation_id: Items_ListShares
capability: shares/share/list
method: GET
path: /v1/workspaces/{workspaceId}/shares
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 788 — Items_ListShares

## Operation

GET `/v1/workspaces/{workspaceId}/shares` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the Share items in a workspace.

By default it includes shares in nested folders; set `recursive` to false to list only one folder, and `rootFolderId` to start from a folder other than the workspace root.

## What it returns or changes

A read. The response `value` is an array of shares, each with the common item fields (`id`, `logicalId`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`) and `properties`: `invitationUrl` (generated once the share has content, so it may be missing on a new empty share), `shareStatus` (`Active` or `Expired`) and `shareVersion` (a zero-padded revision starting at `0001` that increases whenever assets, recipients or policies change). It is paged: when `continuationToken` or `continuationUri` is returned, pass the token as `continuationToken` to get the next page.

## Who can call it and at what scope

Scoped to one workspace. The caller needs a *viewer* workspace role. Delegated scopes: Workspace.Read.All or Workspace.ReadWrite.All. Supported identities: user, service principal and managed identity.

## Limitations

The Share item is in Preview. No throttling limit is stated.
