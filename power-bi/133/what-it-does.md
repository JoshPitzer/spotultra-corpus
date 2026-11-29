---
plane: PowerBI
spotultra_id: "133"
operation_id: Groups_CreateGroup
capability: workspaces-folders/workspaces/create
method: POST
path: /v1.0/myorg/groups
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 133 — Groups_CreateGroup

## Operation

POST `/v1.0/myorg/groups` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation creates a new workspace, represented in the Power BI REST API as a "group." The caller supplies a name, and a new workspace container is provisioned to hold Power BI content such as reports, dashboards, and datasets.

An optional `workspaceV2` query parameter, marked as a preview feature, controls creation; the only supported value is `true`. The request body itself is minimal: it takes only the workspace's name, with no fields for assigning a capacity or domain at creation time.

## What it returns or changes

On success, tenant state changes by the addition of one new workspace/group. The response returns the created `Group` object: `id` (the workspace ID), `name`, `isReadOnly`, and `isOnDedicatedCapacity`. When the workspace is on a dedicated capacity, the response also carries `capacityId`, `dataflowStorageId`, and `defaultDatasetStorageFormat`; `logAnalyticsWorkspace` is not part of this create call's response and only appears when a single group is fetched later.

The `workspaceV2` query parameter changes how the new workspace is created, per its preview-feature description, but does not add any request-body fields for capacity or domain assignment.

## Who can call it and at what scope

This operation is caller-scoped in its effect — it creates one workspace/group usable according to the permissions the caller and any collaborators are subsequently granted on it. It can be called by a service principal profile; service principals must additionally have permission granted by a Fabric administrator to create workspaces, connections, and deployment pipelines. The required scope is Workspace.ReadWrite.All.

## Limitations

The `workspaceV2` query parameter is a preview feature; the only supported value is `true`. None stated for rate limits or pagination.
