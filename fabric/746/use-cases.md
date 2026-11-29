---
plane: Fabric
spotultra_id: "746"
operation_id: Connections_GetConnection
capability: connections/admin-connections/get
method: GET
path: /v1/admin/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 746 — Connections_GetConnection

## 1. Reviewing a connection before deletion

During cleanup an admin picks a connection from the fabric/745 list and reads it with fabric/746 to confirm its type, gateway and last-used timestamps. Satisfied that it is unused, they delete it with fabric/731.

## 2. Answering a security question about one connection

A security reviewer asks whether a named connection uses encryption and which credential type it uses. An admin looks the connection up with fabric/746 and reports `credentialDetails.connectionEncryption` and `credentialDetails.credentialType`.

## 3. Checking a connection before changing ownership

Before adding a new owner, an admin reads the connection with fabric/746 to confirm it is the right one, then lists its assignments with fabric/747 and adds the new owner with fabric/809.
