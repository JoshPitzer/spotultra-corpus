---
plane: PowerBI
spotultra_id: "76"
operation_id: Capacities_GetRefreshables
capability: capacities/refreshables/list
method: GET
path: /v1.0/myorg/capacities/refreshables
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 76 — Capacities_GetRefreshables

## Use this when

- You want a single report of every dataset refresh across all the Power BI capacities you personally have access to.
- You're checking refresh reliability for your own capacities without needing Fabric-administrator rights.
- You want to spot slow or failing refreshes among datasets in capacities you're a member of.
- You're building a personal or team refresh dashboard that covers every capacity you have access to, without listing each capacity separately.
- You need refresh schedule and failure-notification details for datasets across your accessible capacities in one call.
