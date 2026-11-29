---
plane: Fabric
spotultra_id: "437"
operation_id: Items_GetMapDefinition
capability: maps/map/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/maps/{mapId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 437 — Items_GetMapDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/maps/{mapId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Retrieves the full public definition of one specific Map — the actual geospatial content that determines what the Map renders. Where the basic get operation returns only the Map's item-level metadata (name, description, folder, sensitivity label), this operation returns the definition itself: a `map.json` part describing the base map view and style, the data sources (Lakehouse, KQL database, Ontology, or external connection) the Map draws from, icon sources, layer sources, and per-layer rendering settings (bubbles, heatmaps, markers, lines, polygons, filters, and labels), plus an optional `queries` directory of Kusto query files and an optional `.platform` metadata file. The sensitivity label applied to the Map is explicitly not part of the returned definition.

This is a long-running operation issued as an HTTP POST rather than a GET, because retrieving and packaging a definition can take time; the call may complete immediately or return a 202-in-progress response that must be polled to completion.

## What it returns or changes

Returns a `MapDefinitionResponse` containing a `definition` object made up of an optional `format` and a `parts` array. Each part has a `path` (for example `map.json`, `.platform`, or a `queries/layerSource-<id>.kql` file), a `payload` (the content, inline base64-encoded), and a `payloadType` (currently only `InlineBase64`). The optional `format` query parameter can request a specific definition format. This operation reads the Map's definition; it does not itself alter the Map.

## Who can call it and at what scope

The result is scoped to the single Map identified in the path, within the workspace named by `workspaceId` — not tenant-wide. The caller must have *read and write* permissions for that specific Map (a higher bar than the plain read permission needed for the basic get operation). Required delegated scope: `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Supports long-running operations, so a `202 Accepted` response with `Location`, `x-ms-operation-id`, and `Retry-After` headers may need to be polled. The definition response never includes the Map's sensitivity label. A `429` response includes a `Retry-After` header. Common error: `OperationNotSupportedForItem`.
