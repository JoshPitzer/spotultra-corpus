---
plane: PowerBI
spotultra_id: "149"
operation_id: Dataflows_GetDataflows
capability: dataflows/dataflows/list
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 149 — Dataflows_GetDataflows

## Use this when

- You want to see every dataflow that exists in a specific Power BI workspace.
- You need a starting inventory of dataflow names and IDs in a workspace before drilling into any one of them.
- You're building a picker or dropdown that lets someone choose a dataflow from a given workspace.
- You want to check who is listed as the owner (`configuredBy`) of each dataflow in a workspace.
- You need the `model.json` definition URL for one or more dataflows and don't yet know their IDs.
- You're auditing a workspace to confirm how many dataflows it contains.
