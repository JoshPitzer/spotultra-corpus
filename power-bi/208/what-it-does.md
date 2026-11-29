---
plane: PowerBI
spotultra_id: "208"
operation_id: Reports_GenerateTokenInGroup
capability: reports/report-tokens/generate-token
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/GenerateToken
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 208 — Reports_GenerateTokenInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/reports/{reportId}/GenerateToken` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation generates an embed token to view or edit one specific, already-existing report identified by its report ID, within a named workspace. It is relevant only to the "embed for your customers" embedding scenario, where an external application embeds Power BI content for its own users. Unlike a token generated for report creation, this token is issued against a report that already exists.

The caller identifies the workspace and the report, and, in the request body, the access level the token should grant (view or edit), whether the embedded report can be saved as a new report, and optionally row-level security identities to apply. The returned token is then used by the embedding application to render or edit that specific report for its user.

An identity's identity blob can carry the signed-in user's Azure SQL access token, which the consumer fills in when the request is sent; Microsoft documents this for Azure SQL Database in an app-owns-data setup, and on the Fabric SQL sources tried the service refused an effective identity.


## What it returns or changes

This is a write in the sense that it creates a token resource (an embed token) carrying real access permissions; it does not itself modify the report's content. The request body accepts `accessLevel` (View or Edit), `allowSaveAs` (default `false`; whether the embedded report can be saved as a new report), `identities` (row-level security identities, which may target specific reports or datasets), and `lifetimeInMinutes`. On success, it returns an `EmbedToken` object with `token`, `tokenId`, and `expiration`.

## Who can call it and at what scope

The generated token's effect is scoped to the single report identified in the request, within the named workspace — it does not grant access to any other report. It can be called by a user, a service principal (with the considerations documented for embedding with a service principal), or a service principal profile in Power BI Embedded. It requires `Report.ReadWrite.All` or `Report.Read.All`, `Dataset.ReadWrite.All` or `Dataset.Read.All`, and — when `allowSaveAs` is set — `Content.Create`.

## Limitations

For Azure Analysis Services or Analysis Services on-premises live-connection reports, generating an embed token with row-level security may not take effect for several minutes after a Rebind Report call. Microsoft's documentation recommends the newer Generate Token API instead, which supports additional functionality such as tokens spanning multiple items.
