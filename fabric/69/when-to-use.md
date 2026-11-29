---
plane: Fabric
spotultra_id: "69"
operation_id: Gateways_CreateGateway
capability: gateways/gateways/create
method: POST
path: /v1/gateways
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 69 — Gateways_CreateGateway

## Use this when

- You need to set up a brand-new gateway so that Fabric or Power Platform resources can reach data through a specific Azure virtual network and subnet.
- You're provisioning a virtual network gateway tied to a Fabric capacity, and need to define how long it stays idle before going to sleep and how many member gateways it should have.
- You want to establish a streaming virtual network gateway pointed at a particular Azure virtual network resource for streaming connectivity.
- You're automating tenant setup or onboarding and need to programmatically stand up a new gateway rather than creating one through a portal UI.
- You're scaling gateway capacity by adding member gateway count or range settings as part of standing up a new virtual network gateway.
- You need to register a new gateway resource in the tenant as a first step before it can be listed, retrieved, updated, or used by connections.
