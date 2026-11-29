---
plane: PowerBI
spotultra_id: "74"
operation_id: AvailableFeatures_GetAvailableFeatureByName
capability: tenant-settings/available-features/get
method: GET
path: /v1.0/myorg/availableFeatures(featureName='{featureName}')
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 74 — AvailableFeatures_GetAvailableFeatureByName

## Operation

GET `/v1.0/myorg/availableFeatures(featureName='{featureName}')` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the state of one named Power BI feature for the calling user, given the feature's name. It's a targeted lookup: rather than returning every available feature, it answers a single question — is this particular feature enabled for me, and if not, why — in one request.

Like the full-list version of this call, the result distinguishes a basic enabled/disabled state from an extended state that explains a restriction more precisely, such as a feature turned off by an administrator versus one the caller simply isn't licensed for.

## What it returns or changes

The response is a single `AvailableFeature` object (not a wrapped list): `name` (echoing the requested feature's identifier), `state` (`Enabled` or `Disabled`), `extendedState` (`Enabled`, `DisabledByAdmin`, or `UserNotLicensed`), and an optional `additionalInfo` block. For the embed trial feature specifically, `additionalInfo.Usage` reports the percentage of the caller's limited embed-token allowance that has been consumed; workspaces not assigned to a capacity receive a limited number of embed tokens to allow experimenting with the Power BI embedding APIs. The required `featureName` path parameter selects which single feature to look up.

## Who can call it and at what scope

This operation is caller-scoped, not tenant-admin scoped: the spec describes it as returning "the specified available feature for the user by name," addressed under the `myorg` (the caller's own organization context) path segment, with no `/admin/` path segment and no administrator role named in its permissions text. It doesn't require any delegated scopes, and the spec states it can be called by a service principal profile. There is no statement in the spec that the result reflects any user other than the caller, so the feature state returned is the calling identity's own, not a tenant-wide inventory.

## Limitations

None stated.
