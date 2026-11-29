---
plane: PowerBI
spotultra_id: "73"
operation_id: AvailableFeatures_GetAvailableFeatures
capability: tenant-settings/available-features/list
method: GET
path: /v1.0/myorg/availableFeatures
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 73 — AvailableFeatures_GetAvailableFeatures

## Spec source

`tools/sources/authoring/tenant-settings/actions/available-features.json` — the operation located by `"x-spotultra-spotultra-id": "73"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-settings/actions/available-features.json` (spec record)

Returns a list of available features for the user. (`paths["/v1.0/myorg/availableFeatures"]["get"].summary`)
This API call doesn't require any scopes. (`paths["/v1.0/myorg/availableFeatures"]["get"].description`)
Permissions: this API call can be called by a service principal profile. For more information see: Service principal profiles in Power BI Embedded. (`paths["/v1.0/myorg/availableFeatures"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/available-features/get-available-features

Interface: `GET https://api.powerbi.com/v1.0/myorg/availableFeatures`. The `myorg` segment addresses the calling user's own organization context; the operation carries no `/admin/` path segment and no administrator-role requirement is stated.
Response (`AvailableFeatures`, an OData response wrapper) contains `@odata.context` and `features` (array of `AvailableFeature`).
Sample response: a 200 body whose `features` array holds `AvailableFeature` objects, each with `name`, `state`, and `extendedState` (strings, always present) and an optional integer `additionalInfo.Usage`.
Each `AvailableFeature` has `name` (string), `state` (`FeatureState` enum: Enabled, Disabled), `extendedState` (`FeatureExtendedState` enum: Enabled, DisabledByAdmin, UserNotLicensed), and `additionalInfo` (`AdditionalFeatureInfo`).
`AdditionalFeatureInfo.Usage` (integer): workspaces not assigned to a capacity get a limited amount of embed tokens to allow experimenting with the APIs; `Usage` represents the percentage of embed tokens consumed, and only applies to the embed trial feature.
No rate limits, pagination, or preview/beta notices are stated on this page.
