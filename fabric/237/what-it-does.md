---
plane: Fabric
spotultra_id: "237"
operation_id: Items_CreateDigitalTwinBuilder
capability: ontologies/digital-twin-builder/create
method: POST
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 237 — Items_CreateDigitalTwinBuilder

## Operation

POST `/v1/workspaces/{workspaceId}/digitaltwinbuilders` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation provisions a new Digital Twin Builder item — the Fabric item type used to model real-world entities and their relationships as an ontology — inside a specified workspace. Only a `displayName` is required in the request body, so the item can be created as an empty shell that is configured afterward, but a full `definition` (the ontology/graph model content, expressed as a list of definition parts) can also be supplied directly in the same call so the item starts pre-populated. An optional `description` and optional `sensitivityLabelSettings` can also be set at creation time.

Because provisioning a new item can take time, the operation is a long-running operation (LRO): the response can either complete synchronously or return a status that must be polled to completion. Creating a digital twin builder with a definition upfront is the same call documented for creating one, referencing the DigitalTwinBuilder definition article for the structure of the `definition` payload.

## What it returns or changes

On synchronous completion, the response is `201 Created` with the new `DigitalTwinBuilder` object, including its generated `id`, `displayName`, `description`, `type` (`DigitalTwinBuilder`), `workspaceId`, and `sensitivityLabel` if one was applied. When creation is asynchronous, a `202 Accepted` response is returned instead, with `Location` and `x-ms-operation-id` headers for tracking the operation and a `Retry-After` header. This call changes tenant state: it adds a new item to the target workspace.

## Who can call it and at what scope

The write is scoped to the workspace named in the path. The caller must have at least a *contributor* workspace role. The required delegated scope is Item.ReadWrite.All. Only the user identity is supported; service principals and managed identities are not.

## Limitations

The display name starts with a letter, holds only letters, numbers and underscores, and is shorter than 90 characters. The target workspace must be on a supported Fabric capacity to create a digitaltwinbuilder. Digital Twin Builder is a Preview item type. A `429` response includes a `Retry-After` header. Common error codes include `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`, and `WorkspaceItemsLimitExceeded`. Service principal and managed identity callers are not supported.
