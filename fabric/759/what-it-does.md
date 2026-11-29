---
plane: Fabric
spotultra_id: "759"
operation_id: Discovery_ListScopes
capability: mirroring/discovery/list-scopes
method: GET
path: /v1/workspaces/{workspaceId}/catalogmirroring/scopes
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 759 — Discovery_ListScopes

## Operation

GET `/v1/workspaces/{workspaceId}/catalogmirroring/scopes` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the namespaces (scopes) of a source catalog reached through a connection, as a hierarchy, so a caller can pick the `scope` for a mirrored catalog. It is the browse step before creating or updating a MirroredCatalog item.

The `connectionId` query parameter names the connection to the source catalog. `parent`, passed as repeated values in root-first order, lists the children of one namespace instead of the root; `recursive=true` includes nested children.

## What it returns or changes

This is a read operation and changes nothing. The 200 response has a `value` array of scopes, each with `name`, `fullyQualifiedScope` (the full namespace path as an array), `isSelectable` (`Selectable` or `NotSelectable`) and, when `recursive=true`, `children`. Only `Selectable` namespaces can be used as a mirroring scope. When no `parent` is given, the result is wrapped in a single virtual `(root)` entry whose `children` hold the real namespaces; with `parent`, the children are returned directly. `continuationToken` and `continuationUri` appear when more pages remain.

## Who can call it and at what scope

The call is scoped to a workspace. The caller needs at least the viewer workspace role. Delegated scopes: Workspace.Read.All, Workspace.ReadWrite.All or CatalogMirroring.Read.All. Users, service principals and managed identities are all supported.

## Limitations

The API is paginated. A 429 response carries a `Retry-After` header. The documented error `ItemNotFound` means the connection was not found. This is the released version of the scope listing; unlike its beta twin `fabric/165`, it needs no `beta` query parameter.
