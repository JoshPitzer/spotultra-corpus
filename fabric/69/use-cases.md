---
plane: Fabric
spotultra_id: "69"
operation_id: Gateways_CreateGateway
capability: gateways/gateways/create
method: POST
path: /v1/gateways
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 69 — Gateways_CreateGateway

## 1. Standing up a virtual network gateway for a new capacity

A tenant administrator has just provisioned a new Fabric capacity and needs a way for that capacity's workloads to reach data sitting inside a private Azure virtual network. They call this operation with a VirtualNetwork-type request, supplying the capacity ID, a display name, an inactivity-before-sleep interval, and the target virtual network and subnet, so a working gateway exists without any manual portal setup.

## 2. Provisioning a streaming gateway for a new data pipeline

A data engineering team is building a streaming ingestion pipeline that needs private network connectivity into an Azure virtual network. They use this operation with a StreamingVirtualNetwork-type request, naming the gateway and pointing it at the subscription, resource group, virtual network, and subnet that host the streaming source, so the pipeline has a dedicated gateway to route through.

## 3. Automating tenant onboarding with infrastructure as code

A platform team scripts the onboarding of new business units onto Fabric and wants gateway provisioning to happen automatically alongside capacity and workspace setup. As part of that automation, they call this operation to create the gateway resource programmatically, avoiding manual, click-through setup for every new unit.
