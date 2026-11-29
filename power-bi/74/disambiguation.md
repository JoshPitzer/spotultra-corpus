---
plane: PowerBI
spotultra_id: "74"
operation_id: AvailableFeatures_GetAvailableFeatureByName
capability: tenant-settings/available-features/get
method: GET
path: /v1.0/myorg/availableFeatures(featureName='{featureName}')
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 74 — AvailableFeatures_GetAvailableFeatureByName

## Commonly confused with

### PowerBI 73 — AvailableFeatures_GetAvailableFeatures

This sibling returns the full list of available features rather than one specific feature by name.

Choose PowerBI 73 when: you want every available feature's state in one call, or don't already know a specific feature name to look up.
Choose this operation when: you already know the exact feature name you want and only need that one feature's state.
