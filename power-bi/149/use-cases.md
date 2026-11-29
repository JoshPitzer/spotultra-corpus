---
plane: PowerBI
spotultra_id: "149"
operation_id: Dataflows_GetDataflows
capability: dataflows/dataflows/list
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 149 — Dataflows_GetDataflows

## 1. Building a dataflow picker for a workspace

An application needs to show a user every dataflow available in a particular workspace so they can choose one to open or reference, so it lists all dataflows in that workspace to populate the picker.

## 2. Auditing dataflow ownership across a workspace

A workspace administrator wants to know which dataflows exist and who is recorded as the owner of each, so they list the workspace's dataflows and review the `configuredBy` value on each entry.

## 3. Locating a dataflow's definition file

A data engineer needs the `model.json` URL for a dataflow but only knows the workspace it lives in, not its ID, so they list the workspace's dataflows to find the matching entry and its `modelUrl`.
