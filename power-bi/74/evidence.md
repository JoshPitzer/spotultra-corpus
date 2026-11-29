---
plane: PowerBI
spotultra_id: "74"
operation_id: AvailableFeatures_GetAvailableFeatureByName
capability: tenant-settings/available-features/get
method: GET
path: /v1.0/myorg/availableFeatures(featureName='{featureName}')
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 74 — AvailableFeatures_GetAvailableFeatureByName

## Spec source

`tools/sources/authoring/tenant-settings/actions/available-features.json` — the operation located by `"x-spotultra-spotultra-id": "74"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-settings/actions/available-features.json` (spec record)

Returns the specified available feature for the user by name. (`paths["/v1.0/myorg/availableFeatures(featureName='{featureName}')"]["get"].summary`)
This API call doesn't require any scopes. (`paths["/v1.0/myorg/availableFeatures(featureName='{featureName}')"]["get"].description`)
Permissions: this API call can be called by a service principal profile. For more information see: Service principal profiles in Power BI Embedded. (`paths["/v1.0/myorg/availableFeatures(featureName='{featureName}')"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/available-features/get-available-feature-by-name

Interface: `GET https://api.powerbi.com/v1.0/myorg/availableFeatures(featureName='{featureName}')`, with required path parameter `featureName` (string — the feature name). The `myorg` segment addresses the calling user's own organization context; the operation carries no `/admin/` path segment and no administrator-role requirement is stated.
Sample request: `GET https://api.powerbi.com/v1.0/myorg/availableFeatures(featureName='{featureName}')` with a feature name filled into the required `featureName` path parameter and no request body.
Response is a single `AvailableFeature` object (not the OData-wrapper list): `name` (string), `state` (`FeatureState` enum: Enabled, Disabled), `extendedState` (`FeatureExtendedState` enum: Enabled, DisabledByAdmin, UserNotLicensed), and `additionalInfo` (`AdditionalFeatureInfo`).
Sample response: a 200 body holding one `AvailableFeature` object with `name`, `state`, and `extendedState` (strings, always present) and an optional integer `additionalInfo.usage`.
`AdditionalFeatureInfo.Usage` (integer): workspaces not assigned to a capacity get a limited amount of embed tokens to allow experimenting with the APIs; `Usage` represents the percentage of embed tokens consumed, and only applies to the embed trial feature.
No rate limits, pagination, or preview/beta notices are stated on this page.
