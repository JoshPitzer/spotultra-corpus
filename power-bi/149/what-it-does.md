---
plane: PowerBI
spotultra_id: "149"
operation_id: Dataflows_GetDataflows
capability: dataflows/dataflows/list
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 149 — Dataflows_GetDataflows

## Operation

GET `/v1.0/myorg/groups/{groupId}/dataflows` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the full list of dataflows that exist in one specified Power BI workspace. The caller names the workspace by its `groupId` in the path, and the response comes back as a single array covering every dataflow in that workspace — there is no filtering or search parameter, only the workspace target. Microsoft documents these fields as deprecated: `value[].users` in the response (documented as empty and to be removed; use power-bi/24 (`Dataflows_GetDataflowUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead).

Each entry in the returned list carries dataflow metadata such as its ID, name, description, and a URL to its definition file (`model.json`); the owner (`configuredBy`) may also be included. The exact subset of fields present on each entry depends on the API called, the caller's permissions, and what data is available in the Power BI database for that dataflow.

This is a read operation: it inspects and reports on existing dataflows without changing anything in the workspace.

## What it returns or changes

The response is a `Dataflows` object — an OData-style wrapper containing `@odata.context` and a `value` array of `Dataflow` entries. Each `Dataflow` entry may include `objectId` (the dataflow ID), `name`, `description`, `modelUrl` (a link to the dataflow's `model.json` definition file), and `configuredBy` (the dataflow owner). The `users` field is present in the schema but documented as an emptied-out legacy field being phased out in favor of the dedicated admin user-listing calls.

## Who can call it and at what scope

Results are scoped to the single workspace named by `groupId` in the path — this operation lists only the dataflows in that one workspace, not tenant-wide. It can be called by a service principal profile. The required scope is Dataflow.ReadWrite.All or Dataflow.Read.All.

## Limitations

None stated.
