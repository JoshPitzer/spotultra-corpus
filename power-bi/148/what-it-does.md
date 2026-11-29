---
plane: PowerBI
spotultra_id: "148"
operation_id: Tiles_GenerateTokenInGroup
capability: dashboards/dashboard-tokens/generate-tile-token
method: POST
path: /v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/GenerateToken
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 148 — Tiles_GenerateTokenInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/dashboards/{dashboardId}/tiles/{tileId}/GenerateToken` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation generates an embed token that grants access to view a single tile from a dashboard in a specific workspace, rather than the whole dashboard. It is used for the embed-for-your-customers scenario, where an application embeds one Power BI visual for end users who don't have their own Power BI accounts, using this token instead of their own credentials.

The caller identifies the exact tile by workspace (group) ID, dashboard ID, and tile ID, and can optionally attach effective identities to apply row-level security rules so different end users see different data through the same embedded tile.

This call can be made by a service principal profile, and it works with service-principal authentication for customer-facing embedding scenarios.

An identity's identity blob can carry the signed-in user's Azure SQL access token, which the consumer fills in when the request is sent; Microsoft documents this for Azure SQL Database in an app-owns-data setup, and on the Fabric SQL sources tried the service refused an effective identity.


## What it returns or changes

The call creates a new embed token; it does not alter the tile, dashboard, or workspace itself. The response is an `EmbedToken` object with:

- `token` — the embed token string to hand to the embedding client.
- `tokenId` — a unique ID that can be used to correlate the token with audit log entries.
- `expiration` — the UTC date and time the token expires.

Notable request-body parameters: `accessLevel` sets the token's permission level (View, Edit, or Create — Edit and Create mainly apply to report embedding rather than tiles); `identities` supplies effective usernames, roles, and datasets to enforce row-level security; `lifetimeInMinutes` can shorten (never extend) the token's default lifetime; `allowSaveAs` and `datasetId` are documented as applying to report embedding and report-creation scenarios respectively, not to tile tokens.

## Who can call it and at what scope

The generated token is scoped to the specific tile within the specific dashboard and workspace named in the path, not tenant-wide. The caller needs all of the following delegated scopes: Dashboard.ReadWrite.All or Dashboard.Read.All; Report.ReadWrite.All or Report.Read.All; Dataset.ReadWrite.All or Dataset.Read.All. Supported identities include delegated user auth and service principal (including service principal profiles).

## Limitations

This API call is only relevant to the embed-for-your-customers scenario. `lifetimeInMinutes` can only shorten, not extend, the default token lifetime; a value of zero is ignored. No rate limits or pagination are stated in the spec or the Microsoft documentation.
