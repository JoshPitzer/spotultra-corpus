---
plane: PowerBI
spotultra_id: "192"
operation_id: Datasets_PostDatasetUserInGroup
capability: user-access/dataset-users/post-user
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 192 — Datasets_PostDatasetUserInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/users` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation grants a new access right on a Power BI dataset to a specified user or security group, where the dataset lives in a specific group (workspace) identified by id in the request path, alongside the dataset's own id.

The caller identifies the principal to grant access to (by UPN for a user, or by object id for a group) and states the access right to grant: Read, ReadReshare, ReadExplore, or ReadReshareExplore. This operation cannot be used to grant Write access, and it cannot be used to add permissions to a service principal (app principalType) — only user and group principals can be granted access this way.

Because permission changes can take time to propagate, a permission just granted through this call might not be immediately visible through a subsequent listing call until a Refresh User Permissions call is made.

## What it returns or changes

This is a write operation: it adds a new `datasetUserAccessRight` entry for the specified principal (identified by `identifier` and `principalType`) on the target dataset within the specified group/workspace. The response body is empty on success (200 OK). The `datasetUserAccessRight` value in the request determines exactly which access level (Read, ReadReshare, ReadExplore, or ReadReshareExplore) the principal receives.

## Who can call it and at what scope

The effect is scoped to a single dataset that lives in a specific group/workspace identified by `groupId` — not to a dataset in the caller's own "My Workspace", and not tenant-wide. The caller needs the delegated scope Dataset.ReadWrite.All, and must additionally hold ReadReshare permissions on the dataset itself.

## Limitations

Adding permissions to service principals (app principalType) isn't supported. Caller must have ReadReshare permissions on the dataset. This API call can't be used to grant dataset Write permission on the dataset. No rate-limit behavior is stated for this operation.

`principalType: App` is refused by this operation with HTTP 400 `InvalidRequest`; choose a supported verified User or Group principal. The operation-specific service refusal records this restriction without changing the shared principal enum.
