---
plane: Fabric
spotultra_id: "558"
operation_id: Copilot_NL_To_KQL_(beta)
capability: kql/nl-to-kql/generate
method: POST
path: /v1/workspaces/{workspaceId}/realTimeIntelligence/nltokql?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 558 — Copilot_NL_To_KQL_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/realTimeIntelligence/nltokql?beta=true` — fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation converts a natural-language question into a Kusto Query Language (KQL) query. The caller supplies plain-language text describing what they want to know, along with the target cluster URL and database name, and the service returns a generated KQL query that expresses that request against the named database.

The caller can optionally supply chat messages (prior turns of a conversation, each with a role of System, User, or Assistant) so the generation can account for earlier context, and user shots — example pairs of natural language and the corresponding KQL query — to steer how the query should be generated. This API is part of a Beta release, provided for evaluation and development purposes only, and is not recommended for production use; the query parameter `beta` must be set to `true` on every call to access it.

## What it returns or changes

In observed HTTP 200 responses, `kqlQueries` contains the generated results. Read each entry’s `kqlQuery` and `statusCode` together. The entry may also include `errorDetails` and `additionalInformation`. The documented response can instead contain a top-level `kqlQuery` or `error`.

The operation generates query text without executing it or modifying stored Fabric items. It is marked as a write operation because it triggers a billable Copilot generation request rather than because it changes stored state. The request identifies a KQLQueryset, KQLDashboard, or Eventhouse item via `itemIdForBilling`, which is used to bill the request.

## Who can call it and at what scope

This operation is caller-scoped: it requires the caller to have reader or higher permission specifically on the item named by `itemIdForBilling`, and it acts against a cluster and database the caller specifies, not tenant-wide content. The required delegated scope is Workspace.Read.All or Workspace.ReadWrite.All. Among Microsoft Entra identities, this API supports both User and Service principal / Managed identity callers.

## Limitations

The billing item must be a KQLQueryset, KQLDashboard (Real-Time Dashboard), or Eventhouse. Other generic workspace item types, including KQLDatabase, are not eligible billing items. Eligibility does not guarantee the generation request will succeed.

This API is in Beta: it is provided for evaluation and development purposes only, may change based on feedback, and is not recommended for production use. The `beta` query parameter must be set to `true` on every call. The service returns a 429 with a Retry-After header when its rate limit is exceeded; no specific numeric rate limit is stated in the documentation.
