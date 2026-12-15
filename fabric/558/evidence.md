---
plane: Fabric
spotultra_id: "558"
operation_id: Copilot_NL_To_KQL_(beta)
capability: kql/nl-to-kql/generate
method: POST
path: /v1/workspaces/{workspaceId}/realTimeIntelligence/nltokql?beta=true
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 558 — Copilot_NL_To_KQL_(beta)

## Spec source

`tools/sources/authoring/kql/actions/nl-to-kql.json` — the operation located by `"x-spotultra-spotultra-id": "558"` on the fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/nl-to-kql.json` (spec record)

Returns a KQL query generated from natural language. (`paths["/v1/workspaces/{workspaceId}/realTimeIntelligence/nltokql?beta=true"]["post"].summary`)
Permissions: the caller must have reader or higher permission on the item specified by itemIdForBilling. (`paths["/v1/workspaces/{workspaceId}/realTimeIntelligence/nltokql?beta=true"]["post"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/realTimeIntelligence/nltokql?beta=true"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/realtimeintelligence/copilot/nl-to-kql(beta)

Note: this API is part of a Beta release and is provided for evaluation and development purposes only. It may change based on feedback and is not recommended for production use. When calling this API, callers must specify `true` as the value for the query parameter `beta`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Endpoint: POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/realTimeIntelligence/nltokql?beta={beta}.
URI parameters: workspaceId (path, required, uuid, the workspace ID); beta (query, required, boolean, must be true to access this beta API).
Request body: four required members — `clusterUrl` (the URL of the cluster the request targets), `databaseName` (the database the request targets), `itemIdForBilling` (uuid of the KQLQueryset, KQLDashboard or Eventhouse item that the request is billed to) and `naturalLanguage` (the natural-language text the KQL query is generated from) — and two optional ones: `chatMessages`, earlier chat turns that add context, each carrying `content` and a `role` of System, User or Assistant, and `userShots`, example pairs of natural language and KQL query supplied by the user to steer generation.
Response (NlToKqlResponse): kqlQuery (the generated KQL query) and error (an error message if generation failed).
Sample: a request whose required `naturalLanguage` string describes the desired query gets a 200 response whose `kqlQuery` string holds the generated KQL query.
Error responses: 429 Too Many Requests returns an ErrorResponse with a Retry-After header; other status codes return an ErrorResponse, including common error codes OperationNotSupportedForItem (operation not supported for the requested item) and CorruptedPayload (the provided payload is corrupted).

## Observed HTTP 200 responses

Successful requests billed to a KQL queryset, an Eventhouse and a KQL dashboard each returned a `kqlQueries` array. Each observed entry contained the generated `kqlQuery`, integer `statusCode` zero and null `errorDetails`. The `additionalInformation` object contained `errors`, `disabledPlugins`, `textualInformation` and `failureSuggestions`, all null. These observations establish nullability only for those diagnostics. Their populated forms remain unverified.

The contract keeps the documented top-level fields optional alongside the observed array. A response containing only the array must expose the generated query text.

## Maintained eligibility and requirements

The maintained billing identity rule requires Eventhouse, KQLDashboard or KQLQueryset records, and holder lists are limited to those eligible item families.
