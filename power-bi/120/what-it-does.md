---
plane: PowerBI
spotultra_id: "120"
operation_id: Datasets_PutDatasetUser
capability: user-access/dataset-users/put-user
method: PUT
path: /v1.0/myorg/datasets/{datasetId}/users
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 120 — Datasets_PutDatasetUser

## Operation

PUT `/v1.0/myorg/datasets/{datasetId}/users` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation updates the access right that an existing principal already has on a Power BI dataset, replacing it with the access right specified in the request. The dataset it targets is one that lives in the caller's own "My Workspace" rather than in a shared group workspace, because the request path addresses the dataset directly by id with no workspace/group segment.

The caller identifies the principal whose access is being changed (by UPN for a user, or by object id for a group) and supplies the new `datasetUserAccessRight`. Setting the access right to `None` removes all of that principal's permissions on the dataset. This operation cannot be used to add or remove Write permission, cannot update permissions for service principals (app principalType), and cannot remove access that is inherited from a containing folder's permissions.

Because permission changes can take time to propagate, an update made through this call might not be immediately visible through a subsequent listing call until a Refresh User Permissions call is made.

## What it returns or changes

This is a write operation: it replaces the `datasetUserAccessRight` entry for the specified principal (identified by `identifier` and `principalType`) on the target My-Workspace dataset with the value supplied in the request. The response body is empty on success (200 OK). Supplying `None` clears the principal's dataset permissions entirely.

## Who can call it and at what scope

The effect is scoped to a single dataset that lives in the caller's own "My Workspace" — not to a dataset in a specific group/workspace, and not tenant-wide. The caller needs the delegated scope Dataset.ReadWrite.All, and must additionally hold ReadWriteReshare permissions on the dataset itself (folder admins, members and contributors with Reshare permissions, or dataset owners).

## Limitations

Updating permissions to service principals (app principalType) isn't supported. This API can't be used to add or remove write permission. This API can't be used to remove folder-level inherited permissions. Caller must have ReadWriteReshare permissions on the dataset. No rate-limit behavior is stated for this operation.

`principalType: App` is refused by this operation with HTTP 400 `InvalidRequest`; choose a supported verified User or Group principal. The operation-specific service refusal records this restriction without changing the shared principal enum.
