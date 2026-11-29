---
plane: Fabric
spotultra_id: "524"
operation_id: OneLakeSettings_ModifyDefaultTier
capability: onelake/settings/modify-default-tier
method: POST
path: /v1/workspaces/{workspaceId}/onelake/settings/modifyDefaultTier
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 524 — OneLakeSettings_ModifyDefaultTier

## Spec source

`tools/sources/authoring/onelake/actions/settings.json` — the operation located by `"x-spotultra-spotultra-id": "524"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/onelake/actions/settings.json` (spec record)

"Modifies the default OneLake storage tier for a workspace. All files without an explicitly set tier will be moved to the new default tier. You will be billed for any transactions resulting from movement between tiers." (`paths["/v1/workspaces/{workspaceId}/onelake/settings/modifyDefaultTier"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/onelake/settings/modifyDefaultTier"]["post"].description`)
"Permissions: The caller must have an *admin* workspace role." (`paths["/v1/workspaces/{workspaceId}/onelake/settings/modifyDefaultTier"]["post"].description`)
"Required Delegated Scopes: OneLake.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/onelake/settings/modifyDefaultTier"]["post"].description`)
`defaultTier` is a required query parameter of type `OneLakeAccessTier`: "The new default access tier for the workspace. Additional access tier values may be added over time." (`paths["/v1/workspaces/{workspaceId}/onelake/settings/modifyDefaultTier"]["post"].parameters[1].description`)
`OneLakeAccessTier` enum values: `Hot` — "Hot access tier. Highest storage costs and lowest transaction costs." (`definitions["platform.OneLakeAccessTier"]["x-ms-enum"].values[0].description`); `Cool` — "Cool access tier. Lower storage costs and higher transaction costs. Minimum 30 days storage." (`definitions["platform.OneLakeAccessTier"]["x-ms-enum"].values[1].description`); `Cold` — "Cold access tier. Lowest storage costs and highest transaction costs. Minimum 60 days storage." (`definitions["platform.OneLakeAccessTier"]["x-ms-enum"].values[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-settings/modify-default-tier

Supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/onelake/settings/modifyDefaultTier?defaultTier={defaultTier}`.
On success (200 OK) the response body is `ModifyOneLakeWorkspaceDefaultTierResponse`, holding a single, always-present `defaultTier` string that names the tier that was set.
Error codes documented: `UnknownError`, `EntityNotFound` — Workspace not found, `InvalidInput` — Invalid request input, `UserNotAuthorizedForWorkspaceLifecycle` — User is not authorized for the workspace, `LifecycleNotAllowedForMyWorkspace` — Lifecycle settings are not allowed on My Workspace. A 429 response includes a `Retry-After` header.
Sample requests: `POST /v1/workspaces/{workspaceId}/onelake/settings/modifyDefaultTier?defaultTier={defaultTier}` returns 200 with a body whose `defaultTier` string echoes the tier given in the query.

Related: Get Settings (https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-settings/get-settings) documents `lifecycle.defaultTier`, the value this operation changes. A file that was never given a tier of its own lands in that tier.
