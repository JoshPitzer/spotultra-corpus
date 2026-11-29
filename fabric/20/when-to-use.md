---
plane: Fabric
spotultra_id: "20"
operation_id: Connections_UpdateConnection
capability: connections/connections/update
method: PATCH
path: /v1/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 20 — Connections_UpdateConnection

## Use this when

- A connection's password or other credentials have changed and the stored connection needs to be updated to match.
- You want to rename an existing connection's display name without recreating it.
- You need to change a connection's privacy level, for example from private to organizational.
- You're rotating credentials on a connection as part of routine security hygiene.
- You want to allow (or stop allowing) a cloud or personal-cloud connection to be used with an on-premises or VNet data gateway.
- You need to fix a connection's configuration after it was set up incorrectly, without deleting and recreating it.
