---
plane: Fabric
spotultra_id: "290"
operation_id: Topology_GetEventstreamDestination
capability: eventstream/destinations/get
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 290 — Topology_GetEventstreamDestination

## 1. Confirming a destination is healthy after deployment

A data engineer just finished configuring a new Lakehouse destination on an eventstream and wants to confirm it deployed correctly. They pull up the destination by its ID and check the `status` field to make sure it reads Running rather than Failed or Warning, and verify the target Lakehouse table is the one they intended.

## 2. Investigating why events aren't landing

Someone notices data stopped showing up in a downstream Eventhouse table and suspects the eventstream destination feeding it. They retrieve that specific destination's record to see its current status and any populated `error` field, which tells them whether the destination itself failed or is still healthy.

## 3. Reviewing a destination's configuration before making a change

Before editing a destination elsewhere, an administrator wants to see exactly how it's currently configured — its input nodes, input schemas, and type-specific properties like the Activator item, Notebook item, or Eventhouse database it targets — so they don't overwrite something unexpected.
