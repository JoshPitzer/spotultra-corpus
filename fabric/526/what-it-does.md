---
plane: Fabric
spotultra_id: "526"
operation_id: OneLakeSettings_ModifyImmutabilityPolicy
capability: onelake/settings/modify-immutability-policy
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyImmutabilityPolicy
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 526 — OneLakeSettings_ModifyImmutabilityPolicy

## Operation

POST `/v1/workspaces/{workspaceId}/onelake/settings/modifyImmutabilityPolicy` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates or updates an immutability policy on data stored in OneLake for a workspace, identified by its workspace ID in the URL. An immutability policy is a retention lock: once applied with a given `retentionDays` value, it ensures the covered data "remain unaltered once written" for that number of days — a write-once/read-many style guarantee rather than a simple setting toggle. Per the spec and documentation, the feature currently supports exactly one scope, `DiagnosticLogs`, meaning the policy applies specifically to a workspace's OneLake diagnostic logs (the logs produced by the diagnostics setting on this same workspace).

The request body requires a `scope` (currently only `DiagnosticLogs`) and a `retentionDays` integer (minimum 1) specifying how long the covered logs must remain unaltered. The documentation states the policy can only be applied when the workspace is already storing diagnostic logs from other workspaces and already has a retention period applied to those logs — meaning this operation updates an existing retention setting rather than establishing diagnostics from nothing. It also enforces a one-directional constraint: retention days can be increased but not reduced below what is already set, as confirmed by the documented `RetentionDaysReductionNotAllowed` error.

## What it returns or changes

Changes: the immutability (retention-lock) policy applied to a workspace's diagnostic logs — either creating one where none existed (subject to the stated limitations) or extending the retention period of an existing one.

Returns: on success, `200 OK` with no described response body. On an attempt to reduce the retention period below its current value, a `400` error response is returned with error code `RetentionDaysReductionNotAllowed`.

## Who can call it and at what scope

The effect is scoped to the single workspace named by `workspaceId` in the path. The caller must hold the *admin* role on that workspace. The required delegated scope is `OneLake.ReadWrite.All`. Both user identities and service principal / managed identity callers are supported.

## Limitations

Per the documentation, the policy "can be applied only if: The current workspace is storing diagnostic logs from other workspaces" and "There is already a retention period applied to the diagnostics logs in the workspace." Retention days cannot be reduced once set (`RetentionDaysReductionNotAllowed`). Other documented errors: `UserNotAuthorized` (caller must be a workspace admin), `WorkspaceNotFound`, `WorkspaceNotSupported` (workspace not eligible for this setting), and `InternalServerError`. A 429 response includes a `Retry-After` header.
