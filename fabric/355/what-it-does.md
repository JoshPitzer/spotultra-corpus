---
plane: Fabric
spotultra_id: "355"
operation_id: OneLakeDataAccessSecurity_CreateOrUpdateSingleDataAccessRole
capability: user-access/item-data-access-roles/create-or-update-single
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles?preview=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 355 — OneLakeDataAccessSecurity_CreateOrUpdateSingleDataAccessRole

## Operation

POST `/v1/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles?preview=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new OneLake data access role on one specific Fabric item, or updates that role if a role with the same name already exists — an upsert of exactly one named role, identified by the `name` field in the request body rather than by any id in the URL. The role definition submitted is a set of decision rules (each an `effect`, `permission` scopes over `Path` and `Action`, and optional row/column constraints) plus the members — Fabric item members and/or Microsoft Entra ID users, groups, service principals, or managed identities — who are to be granted the role. A data access role controls which folders and tables inside the item its members may read or write; it does not give anyone access to the item itself, which comes from a workspace role or from sharing the item in the portal.

Because the role's name is carried in the request body rather than as a path segment, the caller can choose the `dataAccessRoleConflictPolicy` query parameter to control what happens if the submission conflicts with an existing role: `Overwrite` replaces the existing definition, while `Abort` fails the call instead of silently replacing it. Concurrency is controlled through the optional `If-Match`/`If-None-Match` headers against the role's ETag.

## What it returns or changes

On success (200 for an update, 201 for a newly created role) the response carries an `ETag` header for the resulting role and a `Location` header pointing at the created or updated role's resource URL; no response body is defined. The tenant-state change is scoped to the single named role on the single named item — no other roles on the item are affected by this call.

## Who can call it and at what scope

The change is scoped to the one Fabric item and one workspace named in the path — this call only ever creates or updates a role on that specific item, never tenant-wide or workspace-wide beyond it. The spec states the caller must have *member* or higher role on the workspace, and must hold the `OneLake.ReadWrite.All` delegated scope. Both user identities and service principal/managed identities are supported.

## Limitations

The specification states that callers must specify `true` as the value for the query parameter `preview` when calling this API. The service can return 429 Too Many Requests with a `Retry-After` header; a `Conflict` error occurs when the submission conflicts with an existing role and `dataAccessRoleConflictPolicy` is set to `Abort`.
