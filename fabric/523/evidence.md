---
plane: Fabric
spotultra_id: "523"
operation_id: OneLakeSettings_GetSettings
capability: onelake/settings/get
method: GET
path: /v1/workspaces/{workspaceId}/onelake/settings
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 523 — OneLakeSettings_GetSettings

## Spec source

`tools/sources/authoring/onelake/actions/settings.json` — the operation located by `"x-spotultra-spotultra-id": "523"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/onelake/actions/settings.json` (spec record)

"Get workspace OneLake settings." (`paths["/v1/workspaces/{workspaceId}/onelake/settings"]["get"].summary`)
"Permissions: The caller must have an *admin* workspace role." (`paths["/v1/workspaces/{workspaceId}/onelake/settings"]["get"].description`)
"Required Delegated Scopes: OneLake.Read.All or OneLake.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/onelake/settings"]["get"].description`)
Response schema `GetOneLakeSettingsResponse` contains three top-level fields: `diagnostics` (`OneLakeDiagnosticSettings`, always present), `immutabilityPolicies` (array of `ImmutabilityPolicy`, present only when a policy is configured), and `lifecycle` (`Lifecycle`, "Only present when lifecycle management is enabled" (`definitions["platform.GetOneLakeSettingsResponse"].properties.lifecycle.description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-settings/get-settings

Supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/onelake/settings`.
`diagnostics.status` is Enabled or Disabled; when Enabled, `diagnostics.destination` describes a Lakehouse destination (`type: Lakehouse`, with a `lakehouse` reference by ID or by variable).
Each entry in `immutabilityPolicies` carries a `scope` (currently only `DiagnosticLogs`) and a `retentionDays` integer (minimum 1).
`lifecycle.defaultTier` (`Hot`, `Cool` or `Cold`) is the access tier the workspace uses by default: any file whose tier was never chosen explicitly lives in it. `lifecycle.policy` reads `Active` or `Inactive`, reporting whether one or more of the workspace's lifecycle rules are active.
Error codes documented: `UnknownError`, `WorkspaceNotFound` — Workspace not found, `UserNotAuthorizedSourceWorkspace` — User is not authorized for the workspace. A 429 response includes a `Retry-After` header.
Sample response (all settings present): `diagnostics` carries its `status` and a `destination` whose `type` names a Lakehouse destination with a `lakehouse` reference (`referenceType`, `itemId`, `workspaceId`); `immutabilityPolicies` is an array of entries, each with `scope` and integer `retentionDays`; and `lifecycle` is an object with `defaultTier` and `policy`.
Sample response (diagnostics disabled, no immutability policy): `diagnostics` carries only its `status`, with no `destination`; `immutabilityPolicies` is absent; and `lifecycle` again has `defaultTier` and `policy`.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/onelake/settings"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+lifecycle.accessTimeTracking]`
- `response.variants[200].members[+fileSoftDelete.status]`
- `response.variants[200].members[+fileSoftDelete.retentionPeriodInDays]`

On 2026-12-06 the spec copy's `OneLakeLifecycleSettings.accessTimeTracking` was brought to `platform/definitions/platform.json` in https://github.com/microsoft/fabric-rest-api-specs.git at commit `e2ebfafd2650b41017d85e5dbfa5cf15af96efd6` (committed 2026-12-01), where it is a read-only boolean instead of a reference to the `AccessTimeTrackingStatus` enum it was at `3f8600f9`. The contract member `lifecycle.accessTimeTracking` changed with it from a string with enum 25 to a boolean.
