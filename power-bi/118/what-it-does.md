---
plane: PowerBI
spotultra_id: "118"
operation_id: Datasets_GetDatasetUsers
capability: user-access/dataset-users/get-users
method: GET
path: /v1.0/myorg/datasets/{datasetId}/users
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 118 — Datasets_GetDatasetUsers

## Operation

GET `/v1.0/myorg/datasets/{datasetId}/users` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the full list of principals — users, security groups, and service principals (apps) — that currently have an access-right entry on a specific Power BI dataset. The dataset it targets is one that lives in the caller's own "My Workspace" rather than in a shared group workspace, because the request path addresses the dataset directly by id with no workspace/group segment.

For each principal it lists, the response states the principal's identifier (a UPN for a user, or an object id for a group or app), the principal type, and the specific dataset access right currently granted — ranging from Read through combinations that add Write, Reshare, or Explore.

Because permission changes can take time to propagate, a dataset whose permissions were changed moments ago might not yet reflect that change in this list; the Refresh User Permissions call exists to force that update first.

## What it returns or changes

The response is an OData-wrapped array (`DatasetUsersAccess`) where each entry (`DatasetUserAccess`) reports one principal's `identifier`, `principalType` (User, Group, App, or None), and `datasetUserAccessRight` (one of None, Read, ReadWrite, ReadReshare, ReadWriteReshare, ReadExplore, ReadReshareExplore, ReadWriteExplore, ReadWriteReshareExplore). This is a read-only call: it changes no tenant state and takes no optional parameters beyond the dataset id in the path.

## Who can call it and at what scope

Results are scoped to a single dataset that lives in the caller's own "My Workspace" — not to a dataset in a specific group/workspace, and not a tenant-wide listing. The caller needs the delegated scope Dataset.Read.All or Dataset.ReadWrite.All, and must additionally hold ReadWriteReshare permissions on the dataset itself (dataset owners, or folder admins, members, and contributors with Reshare permissions).

## Limitations

Caller must have ReadWriteReshare permissions on the dataset (folder admins, members and contributors with Reshare permissions, or dataset owners). Recently updated permissions might not be immediately visible through this call until a Refresh User Permissions call is made. No pagination or rate-limit behavior is stated for this operation.
