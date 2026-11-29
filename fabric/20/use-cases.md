---
plane: Fabric
spotultra_id: "20"
operation_id: Connections_UpdateConnection
capability: connections/connections/update
method: PATCH
path: /v1/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 20 — Connections_UpdateConnection

## 1. Rotating a connection's credentials

A database password behind a connection has been rotated for security reasons, and the connection object needs to be updated with the new credentials so items bound to it keep working without being recreated.

## 2. Renaming a connection for clarity

A connection was originally given a vague display name, and someone renames it to something more descriptive so it's easier to find the next time it's listed.

## 3. Loosening a connection's privacy level

A connection was created as private but now needs to be shared more broadly within the organization, so its privacy level is updated to organizational without disturbing anything else about its configuration.
