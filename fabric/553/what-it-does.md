---
plane: Fabric
spotultra_id: "553"
operation_id: Items_GetOrgAppDefinition
capability: apps/org-apps/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 553 — Items_GetOrgAppDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/orgApps/{orgAppId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the public definition — the actual packaged content — of one already-existing OrgApp, identified by its ID, in the specified workspace. Where getting the OrgApp item itself returns metadata like its display name and description, this operation returns the definition parts that make up the OrgApp's content, encoded for transport. An optional `format` parameter selects which definition format to retrieve, since additional formats may be introduced over time.

Retrieving the definition can take time for larger OrgApps, so this operation is a long-running operation: it may return the definition immediately, or return an in-progress response that the caller tracks to completion. The sensitivity label applied to the OrgApp is not included as part of the returned definition.

## What it returns or changes

If retrieval completes synchronously, the response is 200 OK with an `OrgAppDefinitionResponse` object containing the `definition`: an `OrgAppPublicDefinition` with a `format` and a `parts` array, where each part has a `path`, an encoded `payload`, and a `payloadType`. If retrieval is still in progress, the response is 202 Accepted with a `Location` header, an `x-ms-operation-id`, and a `Retry-After` header for tracking the operation. This operation does not itself change the OrgApp — it reads back the content already stored.

## Who can call it and at what scope

The response is scoped to the single OrgApp named by `orgAppId` inside the workspace named by `workspaceId`. The caller must have *read and write* permissions for that specific OrgApp, and the delegated scope Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

If the service rate limit is exceeded, the API returns 429 with a `Retry-After` header. The call fails with OperationNotSupportedForItem if retrieving a definition isn't supported for the requested item. Retrieval can complete asynchronously as a long-running operation, tracked via the `Location`/`x-ms-operation-id`/`Retry-After` headers on a 202 response. When the OrgApp's sensitivity label applies encryption, the definition is returned only to a caller whose usage rights, set in Microsoft Purview, are enough to remove the label. No other rate limit or preview/beta restriction is stated in the spec or documentation.
