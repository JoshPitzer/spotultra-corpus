---
plane: PowerBI
spotultra_id: "152"
operation_id: Dataflows_GetDataflow
capability: dataflows/dataflows/get
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 152 — Dataflows_GetDataflow

## 1. Backing up a dataflow's definition before making changes

Before editing a dataflow's queries, an author exports its current definition to a JSON file so there's a known-good copy to fall back to.

## 2. Reviewing how an existing dataflow is built

An analyst inheriting a dataflow they didn't create exports its definition to see exactly what queries and transformations it contains.

## 3. Migrating a dataflow's definition to another environment

A team wants to recreate a dataflow's logic elsewhere, so they export the existing dataflow's JSON definition as the starting point for the new one.
