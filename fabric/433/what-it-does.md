---
plane: Fabric
spotultra_id: "433"
operation_id: Items_CreateMap
capability: maps/map/create
method: POST
path: /v1/workspaces/{workspaceId}/maps
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 433 — Items_CreateMap

## Operation

POST `/v1/workspaces/{workspaceId}/maps` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates a new Map item in a Fabric workspace. A Fabric Map is a geospatial visualization item that renders map layers — bubbles, heatmaps, markers, lines, and polygons — driven by data sources such as Lakehouses, KQL databases, Ontologies, or external connections, and styled through a configurable base map. This operation is what brings a new Map into existence as a workspace item.

Only a `displayName` is required to create a Map; `description`, `folderId`, `sensitivityLabelSettings`, and the Map's public `definition` are all optional. This means the operation supports two distinct patterns: creating an empty-shell Map (name and optional description only, with no layers or data sources configured yet), or creating a fully configured Map in one call by supplying a `definition` — a `map.json` part describing the base map, data sources, icon sources, layer sources, and layer settings, optionally alongside `queries` (Kusto query files backing layer sources) and a `.platform` metadata file.

This is a long-running operation issued as an HTTP POST: the call may complete immediately with the new Map, or return a 202-in-progress response that must be polled while provisioning completes.

## What it returns or changes

Creates a new Map item in the workspace (or in the folder given by `folderId`, defaulting to the workspace root). On success (`201 Created`), returns the new `Map` object: `id`, `displayName`, `description`, `type` (`"Map"`), `workspaceId`, and `sensitivityLabel` if one was applied. A `202 Accepted` response means provisioning is still in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking completion. Supplying `definition` at creation time populates the Map's layers and data sources immediately rather than leaving it empty; `sensitivityLabelSettings` applies a sensitivity label as part of creation.

## Who can call it and at what scope

The effect is scoped to the single workspace identified by `workspaceId`. The caller must have a *contributor* workspace role for that workspace. Required delegated scope: `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

To create a Map, the workspace must be on a supported Fabric capacity. This is a long-running operation: a `202 Accepted` response may need to be polled via `Location`/`x-ms-operation-id`. A `429` response includes a `Retry-After` header. Common errors: `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload` (for a malformed `definition` payload), and `WorkspaceItemsLimitExceeded`.
