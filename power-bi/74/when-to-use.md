---
plane: PowerBI
spotultra_id: "74"
operation_id: AvailableFeatures_GetAvailableFeatureByName
capability: tenant-settings/available-features/get
method: GET
path: /v1.0/myorg/availableFeatures(featureName='{featureName}')
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 74 — AvailableFeatures_GetAvailableFeatureByName

## Use this when

- You already know the name of a specific Power BI feature and just need to check its current state.
- Your embedding application needs a quick check of whether the embed trial feature is enabled before it starts issuing trial embed tokens, without pulling the whole feature list.
- You want to see how much of your embed trial usage allowance has been consumed for that one feature.
- Your code needs to distinguish whether a feature is off because it's disabled by an administrator or because you're not licensed for it.
- Your application, running under a service principal profile, wants to gate a single feature-specific code path with a single, targeted lookup.
