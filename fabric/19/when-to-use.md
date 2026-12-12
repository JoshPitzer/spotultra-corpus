---
plane: Fabric
spotultra_id: "19"
operation_id: Connections_GetConnection
capability: connections/connections/get
method: GET
path: /v1/connections/{connectionId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 19 — Connections_GetConnection

## Use this when

- You already know a connection's ID and need its full current configuration.
- You want to check exactly what credential type, single sign-on setting, or connection encryption a specific connection currently uses.
- You need to confirm a connection's privacy level or which gateway it routes through before relying on it.
- You want to check whether a cloud connection may be used through an on-premises or VNet data gateway, or whether a shareable cloud connection may be used by items that run user-controlled code such as notebooks.
- You want to see when a specific connection was created or last bound to an item, or when its credentials were last used.
- You're verifying a connection's details before updating, deleting, or testing it.
- You need to double-check a connection's configuration after creating or updating it.
