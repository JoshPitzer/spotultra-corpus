---
plane: PowerBI
spotultra_id: "73"
operation_id: AvailableFeatures_GetAvailableFeatures
capability: tenant-settings/available-features/list
method: GET
path: /v1.0/myorg/availableFeatures
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 73 — AvailableFeatures_GetAvailableFeatures

## Use this when

- You want to check which Power BI features are currently available to you before building against them.
- Your embedding application needs to confirm whether the embed trial feature is still enabled before it starts issuing trial embed tokens.
- You want to see how much of your embed trial token allowance has already been used.
- Your application, running under a service principal profile, needs to confirm at runtime which optional features it can use before calling them.
- You want one call that reports on every available feature at once, rather than checking features one at a time.
