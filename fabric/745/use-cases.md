---
plane: Fabric
spotultra_id: "745"
operation_id: Connections_ListConnections
capability: connections/admin-connections/list
method: GET
path: /v1/admin/connections
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 745 — Connections_ListConnections

## 1. Tenant-wide connection inventory

A Fabric administrator wants a full list of connections for a quarterly governance review. They call fabric/745 and follow `continuationToken` page by page, pacing the calls to stay within 10 requests per minute, then export each connection's type, gateway, privacy level and credential type.

## 2. Finding stale connections

An admin lists all connections with fabric/745 and filters locally on `connectionRecency.lastCredentialUsedDateTime`. For a candidate that looks unused they confirm its details with fabric/746, check who owns it with fabric/747, and remove it with fabric/731.

## 3. Locating a connection to reassign ownership

The owner of a shared connection has left the organization. An admin finds the connection by display name in the fabric/745 result, reads its role assignments with fabric/747, and adds a new owner with fabric/809.
