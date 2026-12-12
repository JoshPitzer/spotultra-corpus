---
plane: Fabric
spotultra_id: "301"
operation_id: Topology_GetEventstreamTopology
capability: eventstream/topology/get-topology
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/topology
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 301 — Topology_GetEventstreamTopology

## Operation

GET `/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/topology` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the full topology of one eventstream in a Fabric workspace, identified by `workspaceId` and `eventstreamId`. It is a read-only call that describes how the eventstream is built, not what it is doing at any given instant beyond the status recorded on each node — it reports the eventstream's configuration graph rather than changing anything.

The topology includes every source feeding the eventstream, every destination it writes to, every stream (default and derived) that carries data between them, and every operator applied along the way (the spec defines eight operator types: Filter, Join, Aggregate, GroupBy, ManageFields, Expand, Union, and SQL). This makes it the way to see the complete shape of an eventstream's data pipeline in one call.

## What it returns or changes

The response is an `EventstreamTopologyResponse` containing a `compatibilityLevel` (the topology's version), a `sources` list, a `destinations` list, a `streams` list, and an `operators` list. Each source and destination entry carries an id, name, type, status, and a `properties` object shaped for its type. A source can be any of the 40 source types the spec lists (Azure Event Hub, Kafka services, CDC connectors, change feeds, Fabric event sources and more), and a destination any of six (Activator, BusinessEvents, CustomEndpoint, Eventhouse, Lakehouse, and Notebook); the spec says more types may be added over time. Streams are of type DefaultStream or DerivedStream, and streams and operators carry their own type-specific `properties` too. Destinations, streams, and operators list their input nodes. The operation returns the complete topology in one response and does not change any tenant state.

## Who can call it and at what scope

Results are scoped to the single eventstream identified in the path, within its workspace — not tenant-wide. The caller must have read permissions for the eventstream, and needs one of the delegated scopes Eventstream.Read.All, Eventstream.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. Both user identities and service principal or managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded it returns a 429 response with a `Retry-After` header indicating how long to wait. If the eventstream cannot be found, the call returns an ItemNotFound error. The full topology is returned in a single response with no pagination. No plan restrictions or preview/beta flags are stated for this operation.
