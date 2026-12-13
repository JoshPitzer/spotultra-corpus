---
plane: Fabric
spotultra_id: "290"
operation_id: Topology_GetEventstreamDestination
capability: eventstream/destinations/get
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 290 — Topology_GetEventstreamDestination

## Operation

GET `/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the full record for one specific destination inside a Fabric eventstream: the destination the caller names by its ID, in one workspace and one eventstream, nothing more and nothing less. A destination is the endpoint an eventstream writes its processed events to — the spec defines six destination types (Activator, BusinessEvents, CustomEndpoint, Eventhouse, Lakehouse, and Notebook) and says more may be added over time; each type carries its own type-specific `properties`.

The response carries the destination's identity (its `id` and `name`), the input nodes feeding it, its input schemas, and its current runtime `status` (values like Running, Paused, Creating, Failed, and so on) plus any `error` information. Because the response includes live status, this call tells the caller whether the destination is currently running, paused, or in some other transitional or failed state — not just its configuration.

This is a targeted lookup by ID, not a listing of every destination on the eventstream, and it does not change anything about the destination — it is a pure read.

## What it returns or changes

Returns a `DestinationResponse` — one of `ActivatorDestinationResponse`, `BusinessEventsDestinationResponse`, `CustomEndpointDestinationResponse`, `EventhouseDestinationResponse`, `LakehouseDestinationResponse`, or `NotebookDestinationResponse` depending on the destination's `type`. Common fields worth knowing: `id` (the destination's unique identifier), `name` (its unique name within the eventstream), `inputNodes` (references to the upstream nodes feeding it), `inputSchemas` (the schemas of incoming data), `status` (the node's current runtime state), and `error` (populated when the destination has failed or has a warning). Type-specific `properties` carry details such as the target Lakehouse item, schema and delta table; the Eventhouse item, its ingestion mode (`DirectIngestion` or `ProcessedIngestion`) and KQL table (plus the KQL database for processed ingestion); the Activator or Notebook item; or, for a BusinessEvents destination, the Event Schema Set item and business event type. A CustomEndpoint destination's `properties` holds no members. This is a read-only call; it changes no tenant state.

## Who can call it and at what scope

Results are scoped to the caller: the caller must have *read* permissions on the specific eventstream that owns the destination, and the call requires one of the delegated scopes Eventstream.Read.All, Eventstream.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. This is not a tenant-wide or admin-level operation — it only returns data the caller's own permissions on that eventstream item allow. Both users and service principals/managed identities are supported callers.

## Limitations

None stated beyond the standard Fabric REST API rate limit: exceeding the service's rate limit returns a 429 response with a `Retry-After` header indicating how long to wait before retrying.
