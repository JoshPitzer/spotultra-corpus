---
plane: Fabric
spotultra_id: "298"
operation_id: Topology_GetEventstreamSourceConnection
capability: eventstream/sources/get-connection
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/connection
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 298 — Topology_GetEventstreamSourceConnection

## 1. Connecting an external producer to a custom-endpoint source

A developer has built a service outside Fabric that needs to publish events into a custom-endpoint source. They retrieve the source's connection details — namespace, EventHub name, and access keys — and use them to configure the producing application.

## 2. Wiring an IoT gateway to feed an eventstream

An integration engineer is configuring a device gateway to send telemetry into an eventstream's custom-endpoint source. They pull the source's `fullyQualifiedNamespace` and `primaryConnectionString` so the gateway can authenticate and publish events.

## 3. Rotating credentials for a producing application

Before rotating a producer's credentials, someone retrieves the source's current connection information to confirm which access key is in use, so they can safely switch the producing application over to the secondary key without an outage.
