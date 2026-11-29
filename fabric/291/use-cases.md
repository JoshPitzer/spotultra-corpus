---
plane: Fabric
spotultra_id: "291"
operation_id: Topology_GetEventstreamDestinationConnection
capability: eventstream/destinations/get-connection
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/connection
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 291 — Topology_GetEventstreamDestinationConnection

## 1. Connecting an external consumer to a custom-endpoint destination

A developer has built a service outside Fabric that needs to consume events being written to a custom-endpoint destination. They retrieve the destination's connection details — namespace, EventHub name, and access keys — and use them to configure the consuming application.

## 2. Providing credentials for a downstream integration

An integration engineer is wiring a monitoring tool to read from an eventstream's custom-endpoint output. They pull the destination's `fullyQualifiedNamespace` and `primaryConnectionString` so the monitoring tool can authenticate and subscribe to the consumer group.

## 3. Verifying which consumer group a client should target

Before deploying a new consumer against a custom-endpoint destination, someone checks the destination's connection information to confirm the exact `consumerGroupName` the client configuration should use, avoiding a mismatch that would silently fail to receive events.
