---
plane: Fabric
spotultra_id: "297"
operation_id: Topology_GetEventstreamSource
capability: eventstream/sources/get
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 297 — Topology_GetEventstreamSource

## Operation

GET `/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the full record for one specific source inside a Fabric eventstream: the source the caller names by its ID, in one workspace and one eventstream, nothing more and nothing less. A source is where an eventstream ingests its incoming events from — the spec's `SourceType` enum lists 40 source types and says more may be added over time. They range from Azure Event Hub, Azure IoT Hub, Azure Service Bus, Apache Kafka and other Kafka services, and Amazon Kinesis, through change-data-capture (CDC) connectors for several databases, Http and Mqtt, to Lakehouse and mirrored-database change feeds, a reference Lakehouse, business events, and Fabric event sources such as FabricJobEvents and FabricOneLakeEvents.

The response carries the source's identity (`id` and `name`), its input schemas, and its current runtime `status` (values like Running, Paused, Creating, Failed, and so on) plus any `error` information. Because the response includes live status, this call tells the caller whether the source is currently running, paused, or in some other transitional or failed state — not just its configuration.

This is a targeted lookup by ID, not a listing of every source on the eventstream, and it does not change anything about the source — it is a pure read.

## What it returns or changes

Returns a `SourceResponse`, discriminated by `type` into one of the 40 source types. Common fields worth knowing: `id` (the source's unique identifier), `name` (its unique name within the eventstream), `inputSchemas` (the schemas of the data it ingests), `status` (the node's current runtime state), and `error` (populated when the source has failed or has a warning). Each source type carries its own `properties` object, shaped for that type: for example the data connection and consumer group of an Azure Event Hub source, the topic and consumer group of a Kafka source, the table and snapshot settings of a CDC source, or the event scope, included event types and filters of a Fabric event source. The CustomEndpoint, Cribl and SAPDatasphere types declare no members in it. This is a read-only call; it changes no tenant state.

## Who can call it and at what scope

Results are scoped to the caller: the caller must have *read* permissions on the specific eventstream that owns the source, and the call requires one of the delegated scopes Eventstream.Read.All, Eventstream.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. This is not a tenant-wide or admin-level operation — it only returns data the caller's own permissions on that eventstream item allow. Both users and service principals/managed identities are supported callers.

## Limitations

None stated beyond the standard Fabric REST API rate limit: exceeding the service's rate limit returns a 429 response with a `Retry-After` header indicating how long to wait before retrying.
