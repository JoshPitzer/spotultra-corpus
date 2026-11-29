---
plane: PowerBI
spotultra_id: "148"
operation_id: Tiles_GenerateTokenInGroup
capability: dashboards/dashboard-tokens/generate-tile-token
method: POST
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/GenerateToken
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 148 — Tiles_GenerateTokenInGroup

## 1. Embedding a single KPI tile in a customer-facing app

A software vendor wants to show just one key metric tile from a dashboard inside their own application, without exposing the rest of the dashboard. They generate an embed token scoped to that specific tile.

## 2. Applying row-level security to an embedded tile per customer

A multi-tenant application embeds the same tile for many customers but each customer should see only their own data. The application generates a token with effective identities specifying the username and roles so row-level security filters the data per viewer.

## 3. Issuing a short-lived token for a temporary embedded tile view

A support portal shows one tile to a user only for the duration of a support session. The application requests a tile token with a shortened lifetime so access to the embedded tile naturally expires when the session ends.
