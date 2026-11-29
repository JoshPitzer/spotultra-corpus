---
plane: Fabric
spotultra_id: "330"
operation_id: Items_CreateGraphQLApi
capability: graphql-api/graphql-api/create
method: POST
path: /v1/workspaces/{workspaceId}/graphQLApis
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 330 — Items_CreateGraphQLApi

## Operation

POST `/v1/workspaces/{workspaceId}/graphQLApis` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new API for GraphQL item in the specified workspace. The caller supplies a display name and, optionally, a description, a target folder, a public GraphQL definition, and sensitivity label settings.

If a public definition (its format and content parts) is included in the request, the item is created with that GraphQL schema already applied; if the definition is omitted, an empty GraphQLApi item is created that can be populated afterward.

Because provisioning a new item can take time, the operation may complete synchronously with a 201 Created response, or it may return 202 Accepted together with a Location header, an x-ms-operation-id, and a Retry-After value that the caller uses to poll the long-running operation until it finishes.

Creating the item requires the target workspace to be on a supported Fabric capacity.

## What it returns or changes

On synchronous completion (201) it returns the created GraphQLApi item — its id, displayName, description, type, workspaceId, and sensitivityLabel when applicable. On 202, it returns operation-tracking headers instead of the item body. It changes tenant state by adding a new API for GraphQL item to the target workspace, consuming one of the workspace's item slots.

## Who can call it and at what scope

The effect is caller-scoped to the target workspace, not tenant-wide: the caller must hold at least the *contributor* workspace role on that workspace to create items in it. The required delegated scope is GraphQLApi.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The workspace must be on a supported Fabric capacity to create a GraphQLApi. The service may return 429 Too Many Requests with a `Retry-After` header. Error codes: InvalidItemType, ItemDisplayNameAlreadyInUse, CorruptedPayload, and WorkspaceItemsLimitExceeded.
