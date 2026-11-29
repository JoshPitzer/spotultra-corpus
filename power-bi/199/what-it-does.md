---
plane: PowerBI
spotultra_id: "199"
operation_id: Reports_GenerateTokenForCreateInGroup
capability: reports/report-tokens/generate-token-for-create
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/GenerateToken
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 199 — Reports_GenerateTokenForCreateInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/reports/GenerateToken` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation generates an embed token that allows a brand-new report to be created in a specified workspace, based on a specified dataset — no report exists yet at the time the token is generated, which is why the request path names only the workspace, not a report. It is relevant only to the "embed for your customers" embedding scenario, where an external application embeds Power BI content for its own users.

The caller identifies the target workspace and, in the request body, the dataset the new report will be built on, along with the access level the token should grant. The returned token is then used by the embedding application to let its user create a report against that dataset inside that workspace.

An identity's identity blob can carry the signed-in user's Azure SQL access token, which the consumer fills in when the request is sent; Microsoft documents this for Azure SQL Database in an app-owns-data setup, and on the Fabric SQL sources tried the service refused an effective identity.


## What it returns or changes

This is a write in the sense that it creates a token resource (an embed token) with real permissions attached; it does not itself create a report or otherwise modify workspace content. The request body accepts `accessLevel` (typically `Create` for this scenario), `datasetId` (the dataset the new report will be created from), `allowSaveAs`, `identities` (row-level security identities), and `lifetimeInMinutes`. On success, it returns an `EmbedToken` object with `token`, `tokenId`, and `expiration`.

## Who can call it and at what scope

The generated token's effect is scoped to creating a report against the specified dataset within the specified workspace — it does not grant access beyond that dataset and workspace. It can be called by a user, a service principal (with the considerations documented for embedding with a service principal), or a service principal profile in Power BI Embedded. It requires all of: `Content.Create`, `Report.ReadWrite.All` or `Report.Read.All`, and `Dataset.ReadWrite.All` or `Dataset.Read.All`.

## Limitations

For Azure Analysis Services or Analysis Services on-premises live-connection reports, generating an embed token with row-level security may not take effect for several minutes after a Rebind Report call. Microsoft's documentation recommends the newer Generate Token API instead, which supports additional functionality such as tokens spanning multiple items.
