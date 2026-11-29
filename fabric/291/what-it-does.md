---
plane: Fabric
spotultra_id: "291"
operation_id: Topology_GetEventstreamDestinationConnection
capability: eventstream/destinations/get-connection
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/connection
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 291 — Topology_GetEventstreamDestinationConnection

## Operation

GET `/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/connection` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the live network connection details for one specific eventstream destination — the information an external client needs to actually connect to and consume from that destination's underlying EventHub-compatible endpoint. It is scoped to a single destination, identified by ID, inside a single eventstream and workspace.

The documentation is explicit that this call only supports custom-endpoint destinations. The response comes in one of two shapes, chosen by its `type` field: a `CustomEndpoint` connection gives the EventHub-compatible namespace, EventHub name, consumer group name, and access keys, while a `KafkaEndpoint` connection gives a Kafka bootstrap server, topic name, security protocol, and SASL authentication settings. It does not describe the destination's configuration or runtime status the way a general destination lookup does — its purpose is narrowly to hand back connection credentials and coordinates.

Because it can return access keys and connection strings, this is a sensitive read: the caller effectively receives credentials capable of consuming or connecting to the destination endpoint.

## What it returns or changes

Returns an endpoint connection object whose `type` says which shape it is. For `CustomEndpoint`: `fullyQualifiedNamespace` (the EventHub-compatible namespace to connect to), `eventHubName` (the name of the EventHub), `consumerGroupName` (the consumer group to read from), and `accessKeys` (an object with `primaryKey`, `secondaryKey`, `primaryConnectionString`, and `secondaryConnectionString` — secrets). For `KafkaEndpoint`: `bootstrapServer` (address including port), `topicName`, `securityProtocol` (`SASL_PLAINTEXT`, `PLAINTEXT`, `SASL_SSL`, or `SSL`), and `authentications` (a list of SASL settings — `OAuthBearer` with a scope, or `Plain` with primary and secondary connection strings and a SASL JAAS configuration string, which are secrets). This is a read-only call; it changes no tenant state.

## Who can call it and at what scope

Results are scoped to the caller and to the specific destination requested: the caller must have *read and write* permissions on the eventstream, and the call requires one of the delegated scopes Eventstream.ReadWrite.All or Item.ReadWrite.All — a stricter requirement than a plain read, reflecting that credentials are being disclosed. This is not a tenant-wide or admin-level operation. Both users and service principals/managed identities are supported callers.

## Limitations

Only custom-endpoint destinations are supported by this operation, per the documentation and spec. Standard rate limits apply: exceeding the service's rate limit returns a 429 response with a `Retry-After` header.
