---
plane: PowerBI
spotultra_id: "4"
operation_id: EmbedToken_GenerateToken
capability: semantic-models/dataset-tokens/generate-token-multi
method: POST
path: /v1.0/myorg/GenerateToken
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 4 — EmbedToken_GenerateToken

## Operation

POST `/v1.0/myorg/GenerateToken` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation generates a single embed token that can grant access to multiple Power BI items at once — any combination of datasets, reports, and target workspaces named in the request body — for the "embed for your customers" scenario. The path carries no group or dataset segment, so the set of items the token covers is expressed entirely inside the request body rather than in the URL.

The caller lists the datasets (each optionally with `xmlaPermissions`), the reports (each optionally allowing edit), and the target workspaces the embedded content may be saved into. Reports and datasets in the request don't need to be related to each other, and a report can be bound to a dataset at embedding time. Row-level security identities can be attached per dataset or report via `identities`, and single-sign-on data source identities via `datasourceIdentities`.

Because the request accepts arrays for `datasets`, `reports`, and `targetWorkspaces`, one call to this operation can produce a token valid across several items spanning potentially different workspaces, rather than being limited to one dataset in one workspace.

An identity's identity blob can carry the signed-in user's Azure SQL access token, which the consumer fills in when the request is sent; Microsoft documents this for Azure SQL Database in an app-owns-data setup, and on the Fabric SQL sources tried the service refused an effective identity.


## What it returns or changes

This is a write operation in the sense that it generates and returns a new credential; it returns `EmbedToken`: `token` (the embed token string), `tokenId` (a UUID usable to correlate audit-log entries with this generation), and `expiration` (the UTC expiration time). The token's `lifetimeInMinutes` can be set to shorten, but not extend, its default expiration.

## Who can call it and at what scope

The token this operation produces is not scoped to a single workspace — it can grant access across whatever datasets, reports, and target workspaces are named in the request, subject to the caller's own permissions on each. Required scope is Content.Create (if a target workspace is specified), Report.ReadWrite.All or Report.Read.All (if a report is specified), Report.ReadWrite.All (if `allowEdit` is set on any report), and Dataset.ReadWrite.All or Dataset.Read.All. It can be called by a service principal profile.

## Limitations

Reports can only be created in workspaces listed in `targetWorkspaces`. All reports, datasets, and target workspaces must reside in V2 workspaces. Maximum of 50 reports, 50 datasets, and 50 target workspaces per request. For Azure Analysis Services or on-premises Analysis Services live-connection reports, an embed token with row-level security might not work for several minutes after a rebind.
