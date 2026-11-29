---
plane: Fabric
spotultra_id: "438"
operation_id: Items_UpdateMapDefinition
capability: maps/map/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/maps/{mapId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 438 — Items_UpdateMapDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/maps/{mapId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Overrides the full public definition of one specific Map, identified by `mapId`. The new `definition` — supplied as a required body field — replaces the Map's existing base map configuration, data sources, icon sources, layer sources, and layer settings wholesale: a required `map.json` part plus optional `queries` (Kusto query files backing layer sources) and `.platform` (environment metadata) parts. This is a full replacement, not a partial edit; the entire prior definition is superseded by the one supplied.

Updating the Map's definition explicitly does not affect its sensitivity label — that stays as it was, unaffected by this call. If the `updateMetadata` query parameter is set to `true` and a `.platform` file is included in the supplied definition, the Map's item-level metadata (such as its display name) is also updated to match what's in that file.

This is a long-running operation issued as an HTTP POST: the call may complete immediately or return a 202-in-progress response that must be polled to completion.

## What it returns or changes

Replaces the identified Map's definition — its base map, data sources, layer sources, and layer settings — with the supplied `MapPublicDefinition`. A successful synchronous completion returns `200 OK` with no response body. A `202 Accepted` response means the update is still in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking completion. When `updateMetadata=true` and a `.platform` part is present, the Map's metadata is also updated from that file's contents. The Map's sensitivity label is left unchanged regardless.

## Who can call it and at what scope

The effect is scoped to the single Map identified in the path, within the workspace named by `workspaceId`. The caller must have *read and write* permissions for that specific Map. Required delegated scope: `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Supports long-running operations, so a `202 Accepted` response may need to be polled via `Location`/`x-ms-operation-id`. The Map's sensitivity label is never affected by this operation. A `429` response includes a `Retry-After` header. Common errors: `OperationNotSupportedForItem` and `CorruptedPayload` — the provided payload is corrupted.
