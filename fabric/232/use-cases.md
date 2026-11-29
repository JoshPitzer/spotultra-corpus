---
plane: Fabric
spotultra_id: "232"
operation_id: Items_GetDigitalTwinBuilderFlow
capability: ontologies/digital-twin-builder-flow/get
method: GET
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 232 — Items_GetDigitalTwinBuilderFlow

## 1. Confirming a flow's current metadata before making a change

Before updating or deleting a flow, a caller wants to double-check its current display name, description, and parent Digital Twin Builder reference to make sure it's the right item. Retrieving the flow by its ID and workspace confirms these details up front.

## 2. Verifying which Digital Twin Builder a flow belongs to

An operator has a flow ID from a log or notification and needs to know which Digital Twin Builder ontology it's tied to. Getting the flow returns its `properties.digitalTwinBuilderItemReference`, identifying the parent item.

## 3. Checking a flow's sensitivity label before handling its data

A compliance reviewer needs to confirm the sensitivity label currently applied to a specific flow before approving further processing. Retrieving the flow's properties surfaces its `sensitivityLabel` alongside the rest of its metadata.
