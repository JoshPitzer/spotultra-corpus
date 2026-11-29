---
plane: Fabric
spotultra_id: "646"
operation_id: Items_CreateVariableLibrary
capability: variable-libraries/variable-library/create
method: POST
path: /v1/workspaces/{workspaceId}/variableLibraries
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 646 — Items_CreateVariableLibrary

## Operation

POST `/v1/workspaces/{workspaceId}/variableLibraries` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new variable library item in the specified workspace. A variable library is a Fabric item that holds named variables and one or more value sets, letting a workspace parameterize pipelines, notebooks, and other items with values that differ between environments. The caller supplies at minimum a display name; a description, a target folder, a public definition (the library's variables and value sets), and sensitivity label settings can all be supplied optionally at creation time.

When a public definition is included, it is submitted in the `VariableLibraryV1` format as a set of base64-encoded definition parts, letting the library be created already populated with its variables and value sets rather than empty.

Because creating a variable library can take time to provision, this operation supports long-running operations: the service may return the created item immediately or accept the request and report progress through a status URL.

## What it returns or changes

This is a write operation: it adds a new variable library item to the workspace's contents. On immediate success (201 Created) it returns the created VariableLibrary object, including its generated `id`, `displayName`, `description`, `type`, `workspaceId`, and — if a sensitivity label was applied — the `sensitivityLabel`. When the workspace also holds a `folderId` for the new item or tags, or a `defaultIdentity`, these appear on the object as well. If provisioning does not complete immediately, the service instead returns 202 Accepted along with a `Location` URL, an `x-ms-operation-id`, and a `Retry-After` value that indicate how to track the operation to completion. Notable optional request fields that alter the outcome: `folderId` places the new library in a specific folder instead of the workspace root; `definition` pre-populates the library's variables and value sets instead of creating it empty; `sensitivityLabelSettings` applies a sensitivity label at creation.

## Who can call it and at what scope

The effect is scoped to the single workspace named in the path, not tenant-wide: the new item is created only in that workspace. The caller must hold a *contributor* workspace role on that workspace. The required delegated scope is VariableLibrary.ReadWrite.All or Item.ReadWrite.All. The operation supports user identities as well as service principal and managed identities.

## Limitations

The workspace must be on a supported Fabric capacity for the creation to succeed. The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header. Creation can complete asynchronously as a long-running operation rather than immediately. Errors returned include InvalidItemType (invalid item type), ItemDisplayNameAlreadyInUse (the display name is already used in the workspace), and CorruptedPayload (the provided payload is corrupted).
