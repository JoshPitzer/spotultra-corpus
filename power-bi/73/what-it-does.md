---
plane: PowerBI
spotultra_id: "73"
operation_id: AvailableFeatures_GetAvailableFeatures
capability: tenant-settings/available-features/list
method: GET
path: /v1.0/myorg/availableFeatures
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 73 — AvailableFeatures_GetAvailableFeatures

## Operation

GET `/v1.0/myorg/availableFeatures` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of Power BI features currently available to the calling user, along with whether each one is enabled. It reports on features such as the embed trial, giving the caller a way to check, in one call, which optional or gated capabilities are currently switched on for them, rather than having to check each feature individually.

Each feature in the result carries both a basic state (enabled or disabled) and an extended state that explains disabled or restricted access more precisely — for example, distinguishing a feature an administrator has turned off from one the caller simply isn't licensed for.

## What it returns or changes

The response is an `AvailableFeatures` object with a `features` array. Each entry has `name` (the feature's identifier, such as `embedTrial`), `state` (`Enabled` or `Disabled`), `extendedState` (`Enabled`, `DisabledByAdmin`, or `UserNotLicensed`), and an optional `additionalInfo` block. For the embed trial feature specifically, `additionalInfo.Usage` reports the percentage of the caller's limited embed-token allowance that has been consumed; workspaces not assigned to a capacity receive a limited number of embed tokens to allow experimenting with the Power BI embedding APIs.

## Who can call it and at what scope

This operation is caller-scoped, not tenant-admin scoped: the spec describes it as returning "a list of available features for the user," addressed under the `myorg` (the caller's own organization context) path segment, with no `/admin/` path segment and no administrator role named in its permissions text. It doesn't require any delegated scopes, and the spec states it can be called by a service principal profile. There is no statement in the spec that the results cover any user other than the caller, so the feature list returned reflects the calling identity's own availability, not a tenant-wide inventory.

## Limitations

None stated.
