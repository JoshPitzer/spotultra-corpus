---
plane: Fabric
spotultra_id: "229"
operation_id: Items_ListDigitalTwinBuilderFlows
capability: ontologies/digital-twin-builder-flow/list
method: GET
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 229 — Items_ListDigitalTwinBuilderFlows

## Operation

GET `/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the set of Digital Twin Builder Flow items that exist in a given Fabric workspace. A Digital Twin Builder Flow is the pipeline item that a Digital Twin Builder (preview) uses to execute mapping and contextualization (relationship) operations against a digital twin builder's ontology; each flow is a child item of exactly one Digital Twin Builder item and is created either on demand or on a defined schedule. This operation enumerates those flow items — it does not open or return any flow's internal pipeline logic (its definition), and it changes no tenant state.

By default the listing is recursive: it returns flows found anywhere under the workspace, including nested folders. The `recursive` parameter can narrow this to a single folder, and `rootFolderId` can redirect the scan to start from a specific folder instead of the workspace root. Because a workspace can contain many items, the response supports pagination through a `continuationToken`.

## What it returns or changes

Each entry in the returned list is a `DigitalTwinBuilderFlow` object with: `id`, `displayName`, `description`, `type` (always `"DigitalTwinBuilderFlow"`), `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and a `properties.digitalTwinBuilderItemReference` that identifies — by ID or by variable — the Digital Twin Builder item the flow belongs to. Optional parameters: `recursive` (folder scope, default `true`), `rootFolderId` (restrict the scan to one folder), `continuationToken` (fetch the next page). This is a read-only operation; it changes nothing.

## Who can call it and at what scope

Results are scoped to the single workspace identified by `workspaceId` — this is a caller-scoped, per-workspace listing, not a tenant-wide one. The caller must hold at least the *viewer* workspace role. Required delegated scopes: `Workspace.Read.All` or `Workspace.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Digital Twin Builder Flow item is currently in Preview. The API supports pagination via `continuationToken`. A `429` response includes a `Retry-After` header. Common error: `InvalidItemType`.
