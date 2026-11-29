---
plane: PowerBI
spotultra_id: "173"
operation_id: Datasets_GenerateTokenInGroup
capability: semantic-models/dataset-tokens/generate-token
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/GenerateToken
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 173 — Datasets_GenerateTokenInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/GenerateToken` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation generates an embed token scoped to exactly one dataset, identified by `datasetId`, that lives in exactly one workspace, identified by `groupId`. Both ids are addressed directly in the request path, so the token this call produces covers only that single dataset — it cannot in the same call also cover a report, a second dataset, or a target workspace. It is used for the "embed for your customers" scenario, and the resulting token can also be used to embed Q&A within an application.

The caller specifies the required access level for the token (View, Edit, or Create). The request body also accepts a `datasetId` (distinct from the `datasetId` path parameter) used to bind a newly created report, but it only applies when generating a token for report creation; and an `allowSaveAs` flag controlling whether the embedded report can be saved as a new report, which only applies when generating a token for report embedding — a different scenario from report creation. Row-level security identities can be attached via `identities`.

Microsoft's documentation notes that the newer Generate Token operation is recommended for creating embed tokens, since it supports covering multiple items in one call; this operation remains the way to generate a token addressed to one specific dataset in one specific workspace.

An identity's identity blob can carry the signed-in user's Azure SQL access token, which the consumer fills in when the request is sent; Microsoft documents this for Azure SQL Database in an app-owns-data setup, and on the Fabric SQL sources tried the service refused an effective identity.


## What it returns or changes

This is a write operation in the sense that it generates and returns a new credential; it returns `EmbedToken`: `token`, `tokenId` (a UUID for correlating audit-log entries with this generation), and `expiration` (the UTC expiration time). `lifetimeInMinutes` can shorten, but not extend, the token's default expiration.

## Who can call it and at what scope

The token is scoped to one dataset in one specific named workspace (group) — not the caller's personal "My Workspace" and not multiple datasets or workspaces at once. The caller needs the delegated scope Dataset.ReadWrite.All or Dataset.Read.All. It can be called by a service principal profile.

## Limitations

None stated beyond the required scope, beyond the note that the newer Generate Token operation supports additional functions such as multi-item tokens that this operation does not.
