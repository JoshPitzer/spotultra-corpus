---
plane: Fabric
spotultra_id: "535"
operation_id: Items_CreateOperationsAgent
capability: agents/operations-agent/create
method: POST
path: /v1/workspaces/{workspaceId}/operationsAgents
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 535 — Items_CreateOperationsAgent

## Operation

POST `/v1/workspaces/{workspaceId}/operationsAgents` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new OperationsAgent item inside a specified Fabric workspace. An OperationsAgent is a Fabric item (currently in Preview) that can be configured with instructions, data sources, and actions so it can monitor conditions and trigger responses — for example, watching database metrics and sending an alert or running a remediation pipeline when a threshold is crossed.

At minimum, the caller supplies a display name for the new item. Optionally, the caller can also supply a description, a folder to place the item in, sensitivity label settings, and a full definition payload (instructions, data sources such as Kusto databases or Ontology items, actions such as Power Automate flows or Fabric job invocations, a notification destination, and whether the agent should run). If no definition is supplied, the OperationsAgent is created without configured behavior and can be configured afterward.

Because provisioning an item can take time, this operation supports long-running operations (LRO): the service may return immediately with the created item, or accept the request and report that provisioning is still in progress, giving the caller a way to poll for completion.

## What it returns or changes

On success, this operation adds a new OperationsAgent item to the workspace's item inventory. A synchronous success returns the created OperationsAgent object, including its `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `properties` (containing its `state`, either `Active` or `Inactive`), `tags`, `defaultIdentity`, and `sensitivityLabel`. If provisioning takes longer, the response instead indicates the request was accepted and provides a `Location` URL, an `x-ms-operation-id`, and a `Retry-After` interval so the caller can track completion.

Notable optional parameters: `folderId` places the new item in a specific workspace folder instead of the workspace root; `definition` supplies the agent's configuration (instructions, data sources, actions, notification destination, and run state) at creation time rather than leaving it unconfigured; `sensitivityLabelSettings` applies a sensitivity label to the new item as part of creation.

## Who can call it and at what scope

This operation is scoped to a single workspace named in the request; it creates one item in that workspace and does not affect other workspaces or the tenant as a whole. The caller must hold the contributor workspace role (or higher) on the target workspace. The required delegated scope is Item.ReadWrite.All. It supports calls made by a user identity; service principals and managed identities are not supported for this operation.

## Limitations

OperationsAgent is currently in Preview. The workspace must be on a supported Fabric capacity to create an OperationsAgent. The description field, if supplied, is limited to 256 characters. Requests are subject to service rate limiting, which returns a 429 response with a `Retry-After` header. Common failure conditions include an invalid item type, a display name already in use in the workspace, a corrupted request payload, and the workspace's item limit being exceeded. An agent takes only one data source: a create with two was refused with `InvalidInput`.
