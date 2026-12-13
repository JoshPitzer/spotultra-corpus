---
plane: Fabric
spotultra_id: "866"
operation_id: Items_ListPlaybooks
capability: playbooks/playbook/list-playbooks
method: GET
path: /v1/workspaces/{workspaceId}/playbooks
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 866 — Items_ListPlaybooks

## Operation

GET `/v1/workspaces/{workspaceId}/playbooks` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the Playbook items in a workspace, optionally limited to a folder. A Playbook is a Fabric item that holds a hierarchy of sections, each with its own contexts and its own User and Curator role assignments; the context it holds is what Microsoft IQ draws on (fabric/891, fabric/892).

## What it returns or changes

Returns 200 with a `value` array of Playbooks, each with the item's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `logicalId`, `sensitivityLabel` and `defaultIdentity`. `rootFolderId` limits the list to one folder and `recursive` (default true) decides whether nested folders are included. The list is paginated with `continuationToken` and `continuationUri`. `InvalidItemType` is a documented error.

## Who can call it and at what scope

The read is scoped to one workspace. The caller must have a viewer workspace role. Required delegated scopes: Workspace.Read.All or Workspace.ReadWrite.All. Both user identities and service principals or managed identities are supported.

## Limitations

The Playbook item is in Preview. Only item properties are returned, not sections, contexts or section role assignments. The service enforces a rate limit and returns 429 with a `Retry-After` header when it is exceeded. Results are paginated.
