---
plane: PowerBI
spotultra_id: "158"
operation_id: Dataflows_GetUpstreamDataflowsInGroup
capability: dataflows/dataflow-sub-resources/get-upstream-dataflows
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 158 — Dataflows_GetUpstreamDataflowsInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/upstreamDataflows` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of upstream dataflows for a specified dataflow — the other dataflows, within the same workspace, that the named dataflow depends on. It is a read-only lookup: given a workspace ID and a dataflow ID, it reports the dependency edges pointing into that dataflow from elsewhere in the workspace.

The result is a dependency listing, not the dataflow's own definition or refresh history. It answers "what does this dataflow rely on" rather than "what does this dataflow contain" or "how has this dataflow been refreshing."

## What it returns or changes

The response is an OData-wrapped collection (`DependentDataflows`) containing a `value` array of `DependentDataflow` entries. Each entry carries `targetDataflowId` (the upstream dataflow's ID) and `groupId` (the workspace ID that upstream dataflow belongs to). There are no optional parameters beyond the required `groupId` and `dataflowId` path values, so there is nothing to tune about what is returned.

## Who can call it and at what scope

Results are scoped to the single dataflow identified by `dataflowId` within the workspace identified by `groupId` — the caller sees only that dataflow's upstream dependencies, not a tenant-wide dependency map. The caller needs the `Dataflow.ReadWrite.All` or `Dataflow.Read.All` delegated scope, and access requires appropriate rights on the containing workspace. The call can be made by a user identity or by a service principal profile.

## Limitations

None stated.
