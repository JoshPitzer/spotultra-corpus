---
plane: Fabric
spotultra_id: "731"
operation_id: Connections_DeleteConnection
capability: connections/admin-connections/delete
method: DELETE
path: /v1/admin/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 731 — Connections_DeleteConnection

## 1. Removing a non-compliant connection

A compliance review finds a connection pointing at an unapproved data source. An admin confirms it with fabric/746 and deletes it with fabric/731.

## 2. Cleaning up after a departed owner

An employee left and their personal cloud connections are no longer needed. An admin finds them in the fabric/745 list, checks the owners with fabric/747, and deletes each one with fabric/731.

## 3. Scheduled stale-connection cleanup

A service principal job lists all connections with fabric/745, picks those whose `connectionRecency` timestamps show no use for a long period, and deletes them with fabric/731.
