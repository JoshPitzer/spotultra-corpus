---
plane: Fabric
spotultra_id: "16"
operation_id: Connections_CreateConnection
capability: connections/connections/create
method: POST
path: /v1/connections
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 16 — Connections_CreateConnection

## Use this when

- You need to set up a brand-new connection to a data source that no existing connection already covers.
- You're onboarding a new database, web endpoint, or other data source and want to store its credentials once so items can reuse them.
- You want to create a cloud connection that can be shared with others, or a personal cloud connection that can't.
- You're wiring up a connection that routes through an on-premises data gateway, a virtual network gateway, or a streaming virtual network gateway, and need to register it under that gateway.
- You want to set the privacy level (private, organizational, or public) for a new connection at the time it's created.
- You're automating environment setup and need to provision connections programmatically rather than through the portal.
