---
plane: Fabric
spotultra_id: "829"
operation_id: Items_CreateMonitoring
capability: monitoring/monitoring/create
method: POST
path: /v1/workspaces/{workspaceId}/monitoringItems
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 829 — Items_CreateMonitoring

## Operation

POST `/v1/workspaces/{workspaceId}/monitoringItems` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates a Monitoring item in a Fabric workspace, optionally with an initial definition, folder and sensitivity label.

`displayName` is required and must be 2 to 128 characters of ASCII letters, digits, underscores, periods and hyphens, with no spaces and no leading or trailing double underscore. Optional members are `description` (up to 256 characters), `folderId` (the workspace root is used when omitted), `definition` (format `MonitoringV1` with a list of parts) and `sensitivityLabelSettings`.

## What it returns or changes

This operation adds a new item to the workspace. It is long-running: a 201 response returns the new Monitoring item (with `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `logicalId`, `tags`, `sensitivityLabel`, `defaultIdentity` and `properties.dataCollectionState` (`Enabled` or `Disabled`)); a 202 response means provisioning is still in progress, with `Location`, `x-ms-operation-id` and `Retry-After` headers for tracking the operation, whose final result is the 201 item.

## Who can call it and at what scope

The call is scoped to one workspace. The caller needs at least the contributor workspace role. Delegated scope: Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

The Monitoring item is in Preview. The workspace must be on a supported Fabric capacity. Documented errors: `ItemDisplayNameAlreadyInUse`, `WSMDisplayNameRequired`, `WSMDisplayNameInvalid`, `CorruptedPayload` and `WorkspaceItemsLimitExceeded`. A 429 response carries a `Retry-After` header.
