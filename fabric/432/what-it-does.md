---
plane: Fabric
spotultra_id: "432"
operation_id: Items_ListMaps
capability: maps/map/list
method: GET
path: /v1/workspaces/{workspaceId}/maps
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 432 — Items_ListMaps

## Operation

GET `/v1/workspaces/{workspaceId}/maps` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the list of Map items that exist in a specified Fabric workspace. A Fabric Map is a geospatial visualization item: it renders map layers (bubbles, heatmaps, markers, lines, and polygons) built from data sources such as Lakehouses, KQL databases, Ontologies, or external connections, styled through a base map and layer settings. This operation surfaces the Map items themselves as workspace-level artifacts — their identity and basic properties — not the geospatial content each Map renders.

By default the listing covers the workspace's folder and every folder nested beneath it; the `recursive` query parameter can narrow this to a single folder, and `rootFolderId` can scope the listing to a specific folder rather than the workspace root. Because a workspace can contain many Maps, the response is paginated: a `continuationToken` (and corresponding `continuationUri`) is returned when more results remain, letting the caller retrieve subsequent pages.

This is a pure read: it inspects and returns metadata about existing Map items, it creates nothing, and it changes no tenant state.

## What it returns or changes

Returns a `Maps` object containing a `value` array of `Map` entries. Each entry includes the item's `id`, `displayName`, `description`, `type` (`"Map"`), `workspaceId`, `folderId`, any applied `tags`, its `defaultIdentity`, and its `sensitivityLabel` if one is applied. When more results are available, the response also includes a `continuationToken` and `continuationUri` for retrieving the next page. This operation returns properties only — it does not include a Map's geospatial layer definition, which is retrieved separately.

## Who can call it and at what scope

Results are scoped to the single workspace identified by `workspaceId`, not tenant-wide. The caller must have a *viewer* workspace role for that workspace. Required delegated scope: `Workspace.Read.All` or `Workspace.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Supports pagination via `continuationToken`/`continuationUri`; a single response may not include every Map in the workspace if the result set is large. A `429` response includes a `Retry-After` header. Common error: `InvalidItemType` — invalid item type. No plan or preview restriction is stated for this operation.
