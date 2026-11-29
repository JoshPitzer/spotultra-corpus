---
plane: PowerBI
spotultra_id: "73"
operation_id: AvailableFeatures_GetAvailableFeatures
capability: tenant-settings/available-features/list
method: GET
path: /v1.0/myorg/availableFeatures
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 73 — AvailableFeatures_GetAvailableFeatures

## Commonly confused with

### PowerBI 74 — AvailableFeatures_GetAvailableFeatureByName

This sibling retrieves a single named feature's state rather than the full list of available features.

Choose PowerBI 74 when: you already know the exact feature name you want to check and only need that one feature's state.
Choose this operation when: you want the full list of available features returned in one call.
