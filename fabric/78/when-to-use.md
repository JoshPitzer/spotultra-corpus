---
plane: Fabric
spotultra_id: "78"
operation_id: Gateways_RestartGateway
capability: gateways/gateways/restart
method: POST
path: /v1/gateways/{gatewayId}/restart
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 78 — Gateways_RestartGateway

## Use this when

- A vnet data gateway is behaving oddly or appears stuck and you want to bring it back to a clean, running state.
- Scheduled refreshes or connections through a vnet gateway have started failing and you want to force the underlying gateway process to restart to clear the problem.
- You just changed configuration on a vnet gateway and want to cycle it so the change takes effect cleanly.
- You want to recover a vnet gateway from a bad or unresponsive state without deleting and recreating it.
- As part of routine maintenance, you want to bounce a vnet gateway to keep its connection to the network fresh.
- You need to programmatically trigger a gateway restart and then track its completion via a status URL and operation ID because the restart may not finish instantly.
