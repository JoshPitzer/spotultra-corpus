---
plane: Fabric
spotultra_id: "26"
operation_id: Connections_TestConnection
capability: connections/connections/test
method: POST
path: /v1/connections/{connectionId}/testConnection
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 26 — Connections_TestConnection

## 1. Diagnosing a failed refresh

A scheduled refresh that depends on a connection has started failing, and someone wants to know whether the connection itself is the problem. Testing the connection returns Online or Offline, plus an error message if it's offline, pinpointing whether the connection is the cause.

## 2. Validating credentials after an update

After rotating a connection's password through an update, the person making the change wants to confirm the new credentials actually work before telling anyone the connection is ready to use again.

## 3. Routine health check on a gateway connection

An administrator periodically tests connections that route through an on-premises gateway to catch credential expiry or gateway outages before they cause a refresh failure downstream.
