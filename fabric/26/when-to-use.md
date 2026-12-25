---
plane: Fabric
spotultra_id: "26"
operation_id: Connections_TestConnection
capability: connections/connections/test
method: POST
path: /v1/connections/{connectionId}/testConnection
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 26 — Connections_TestConnection

## Use this when

- You want to check whether a connection can actually reach its data source right now, not just read its stored settings.
- A refresh or item using a connection is failing, and you want to confirm whether the connection itself is online or offline.
- You just created or updated a connection's credentials and want to verify they actually work before relying on it.
- You suspect a connection's credentials have expired or changed on the source side and want confirmation before troubleshooting further.
- You want the specific error explaining why a connection is offline, such as a missing gateway or incorrect credentials.
- You're validating a gateway connection's health as part of routine monitoring.
