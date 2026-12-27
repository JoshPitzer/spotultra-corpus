---
plane: Fabric
spotultra_id: "230"
operation_id: Items_CreateDigitalTwinBuilderFlow
capability: ontologies/digital-twin-builder-flow/create
method: POST
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 230 — Items_CreateDigitalTwinBuilderFlow

## Operation

POST `/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates a Digital Twin Builder Flow in the specified workspace. Supply `displayName`. To reference an existing builder, supply its `itemId` and `workspaceId` under `creationPayload.digitalTwinBuilderItemReference`. Omit `referenceType` from the caller input. SpotUltra derives `ById` for the outgoing request.

The new flow can be created two different ways, and only one may be used per call. It can be an empty-shell creation that simply references an existing Digital Twin Builder item by ID through `creationPayload.digitalTwinBuilderItemReference`, leaving the flow's internal pipeline logic to be configured afterward. Alternatively, the full pipeline logic can be supplied immediately through a `definition` object containing the flow's definition parts. The request also accepts an optional `description` (up to 256 characters) and optional `sensitivityLabelSettings` to apply a sensitivity label at creation time.

This is a long-running operation: it can complete synchronously or return a 202-in-progress response that must be polled to completion.

## What it returns or changes

Creates a new tenant-state item: a Digital Twin Builder Flow in the target workspace, linked to the referenced Digital Twin Builder item. On success (`201 Created`), the response is the created `DigitalTwinBuilderFlow` object (`id`, `displayName`, `description`, `type`, `workspaceId`, and other item properties). A `202 Accepted` response means provisioning is still in progress, and carries `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the operation to completion.

## Who can call it and at what scope

The effect is scoped to the single workspace named in the request — this creates an item in that workspace only, not tenant-wide. The caller must hold the *contributor* workspace role. Required delegated scope: `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Digital Twin Builder Flow item is currently in Preview. The workspace must be on a supported Fabric capacity to create this item type. A request holds exactly one of `creationPayload` and `definition`: both are not allowed, and a create with neither is refused. A `429` response includes a `Retry-After` header. Common errors: `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`, `WorkspaceItemsLimitExceeded`.
