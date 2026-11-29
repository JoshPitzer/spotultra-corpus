---
plane: Fabric
spotultra_id: "184"
operation_id: Items_CreateDataAgent
capability: agents/data-agent/create
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 184 — Items_CreateDataAgent

## Operation

POST `/v1/workspaces/{workspaceId}/dataAgents` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new DataAgent item in a specified Fabric workspace. A DataAgent is a Fabric item that lets people query data conversationally; creating one adds a fresh, empty (or pre-configured) agent to the workspace's item catalog.

The new DataAgent can be created bare, with only a display name, or it can be created already carrying a public definition — a set of configuration parts (for example a data source configuration and few-shot examples) supplied as base64-encoded payloads in the request. A sensitivity label can also be applied to the item at creation time.

Because provisioning a DataAgent can take time, this call is a long-running operation: the server may return the finished item immediately, or accept the request and hand back a status URL and operation ID that the caller polls until provisioning completes.

## What it returns or changes

This is a write: it adds a new DataAgent item to the workspace's tenant state. On immediate success (201 Created) it returns the full new `DataAgent` object, including its generated item ID, display name, description, workspace ID, and sensitivity label. On 202 Accepted, no item is returned yet; the `Location`, `x-ms-operation-id`, and `Retry-After` response headers let the caller track completion of the long-running operation.

Notable request fields: `displayName` (required) names the item; `description` sets its description (up to 256 characters); `folderId` places it in a specific workspace folder instead of the workspace root; `definition` supplies a full public definition so the agent is created already configured rather than empty; `sensitivityLabelSettings` applies a sensitivity label immediately, either failing the creation if the label can't be applied or ignoring the failure, depending on the chosen strategy.

## Who can call it and at what scope

The caller must hold a *contributor* role on the target workspace. This is caller-scoped: the new item is created in, and belongs to, the single workspace named in the path — this call does not act tenant-wide. It requires the delegated scope Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The target workspace must be on a supported Fabric capacity; creation is not possible on capacities that don't support the item type. The service enforces a rate limit and returns a `Retry-After` header on 429 responses. Creation can fail if the display name is already used in the workspace, the payload is corrupted, or the workspace has reached its item limit.
