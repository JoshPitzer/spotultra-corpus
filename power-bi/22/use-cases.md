---
plane: PowerBI
spotultra_id: "22"
operation_id: Dataflows_GetDataflowDatasourcesAsAdmin
capability: tenant-inventory-audit/admin-dataflows/datasources
method: GET
path: /v1.0/myorg/admin/dataflows/{dataflowId}/datasources
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 22 — Dataflows_GetDataflowDatasourcesAsAdmin

## 1. Confirming gateway dependency before a gateway retirement

A Fabric administrator is planning to retire an on-premises data gateway and needs to know which dataflows depend on it. This operation returns a dataflow's data sources including the `gatewayId` each one is bound to, without needing personal access to the dataflow.

## 2. Reviewing a dataflow's data source footprint

An administrator wants to see exactly which servers and databases a specific dataflow connects to as part of a security review. This operation returns each data source's `connectionDetails`, including server and database, for that dataflow.

## 3. Confirming a deleted source still appears in history

An administrator needs to verify that a data source removed from a dataflow's configuration still shows up in the historical source list, since deleted sources continue to appear in this response. Calling this operation on the dataflow's ID surfaces that entry alongside the dataflow's current sources.
