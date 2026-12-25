---
plane: Fabric
spotultra_id: "540"
operation_id: Items_UpdateOperationsAgentDefinition
capability: agents/operations-agent/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 540 — Items_UpdateOperationsAgentDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the definition of an existing OperationsAgent item in a Fabric workspace. The caller supplies the definition as a set of parts, most importantly a `Configurations.json` part holding the agent's instructions, its data sources, its actions, its identity settings and its run state. A `configuration` that is sent replaces the stored one, so data sources and actions sent empty are removed. A `configuration` or `identity` left out stays as it is.

Because the definition can be large or take time to validate and store, this API supports long-running operations. A caller submits the update and either receives an immediate 200 with the update already applied, or a 202 indicating the update is still in progress, along with a `Location` URL and an `x-ms-operation-id` that can be used to poll the operation's status until it completes.

Updating the definition does not affect the item's sensitivity label — that is tracked and managed separately from the definition content.

## What it returns or changes

On success, the OperationsAgent's stored definition in the workspace is changed to the one supplied in the request. The optional `updateMetadata` query parameter controls whether the item's Fabric metadata is also refreshed from a `.platform` file included among the definition's parts — when true and a `.platform` part is present, that metadata is applied; otherwise only the definition content changes. The cited documentation does not itemize which metadata fields the `.platform` file carries. A 202 response includes a `Retry-After` header indicating how long to wait before polling the operation status.

## Who can call it and at what scope

This operation is scoped to a single OperationsAgent item within a single workspace, identified by `workspaceId` and `operationsAgentId` in the path — it does not affect any other item or any other workspace. The caller must have both read and write permissions on that specific OperationsAgent item. The required delegated scope is `Item.ReadWrite.All`. It supports user identities; it does not support service principal or managed identity callers.

## Limitations

The OperationsAgent item type is in Preview. Documented error conditions include `OperationNotSupportedForItem` (operation not supported for the requested item) and `CorruptedPayload` (the provided payload is corrupted). The service enforces a rate limit; requests exceeding it receive a 429 with a `Retry-After` header. Definition payload parts currently support only the `InlineBase64` payload type, and the definition format currently supports only `OperationsAgentV1`. A read does not return `messageDestination`: on creates (fabric/535) it was accepted and was missing when the agent was read back, so whether Fabric kept it is not known. An agent takes only one data source.
