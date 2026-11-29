---
plane: Fabric
spotultra_id: "650"
operation_id: Items_GetVariableLibraryDefinition
capability: variable-libraries/variable-library/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 650 — Items_GetVariableLibraryDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the public definition — the actual content — of one variable library in a workspace. A variable library holds sets of variables used to parameterize a Fabric deployment, and its definition is the set of files that make up that content, such as the list of variables, one or more value sets, and library settings. The call is issued as a POST because the definition is returned as a payload of files rather than a simple resource representation, and an optional `format` query parameter can be used to request the definition in a specific format. The sensitivity label applied to the library is not included in the definition returned by this call. Because retrieving a definition can take time, the operation supports long-running-operation handling: instead of the definition coming back immediately, the service can accept the request and let the caller poll for completion.

## What it returns or changes

The operation is a read of content and changes no tenant state. On success it returns a `definition` object containing a `format` string (the variable library definition format, such as `VariableLibraryV1`) and a `parts` array. Each part carries a `path` (for example `variables.json`, `valueSets/valueSet1.json`, `settings.json`, or `.platform`), a base64-encoded `payload`, and a `payloadType` describing how the payload is encoded (currently `InlineBase64`).

## Who can call it and at what scope

The result is scoped to the single variable library identified in the path, not tenant-wide: the caller must have *read and write* permission on that variable library. The required delegated scope is VariableLibrary.ReadWrite.All or Item.ReadWrite.All. The operation supports user identities as well as service principal and managed identities.

## Limitations

The service enforces a rate limit; when exceeded, it returns a 429 response with a `Retry-After` header indicating how long to wait before retrying. Because the operation is a long-running operation, a request can come back as 202 Accepted with a `Location` and `x-ms-operation-id` for tracking completion rather than the definition immediately. An OperationNotSupportedForItem error is returned when the operation is not supported for the requested item.
