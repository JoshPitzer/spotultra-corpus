---
plane: PowerBI
spotultra_id: "76"
operation_id: Capacities_GetRefreshables
capability: capacities/refreshables/list
method: GET
path: /v1.0/myorg/capacities/refreshables
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 76 — Capacities_GetRefreshables

## 1. Personal refresh health check across your capacities

You have standard access to several Power BI capacities and want to see every dataset's refresh reliability without listing each capacity one by one. This operation returns refreshables across all of them in a single call.

## 2. Spotting slow or failing refreshes on your own capacities

You suspect some datasets you're responsible for are refreshing slowly or failing often. Filtering this operation's results by average duration or failure count surfaces the problem datasets across your accessible capacities.

## 3. Building a team refresh dashboard without administrator rights

You want a refresh-monitoring dashboard for your team's capacities but don't hold Fabric-administrator rights. This operation, backed by Capacity.Read.All, gives you that view for every capacity you have standard access to.
