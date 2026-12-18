---
plane: Fabric
spotultra_id: "845"
operation_id: Items_GetShareDefinition
capability: shares/share/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 845 — Items_GetShareDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/shares/{shareId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Gets the public definition of a Share item: its configured assets, recipients and policies.

Runtime state such as the invitation URL, share status and share version is not part of the definition.

## What it returns or changes

A read. It can be long-running: a 200 response returns `definition.parts` (each with `path`, a Base64 `payload` and `payloadType` `InlineBase64`), while a 202 response gives `Location`, `x-ms-operation-id` and `Retry-After` headers to track the operation and fetch the result.

## Who can call it and at what scope

Scoped to one share in one workspace. The caller needs read and write permission on the share. Delegated scope: Item.ReadWrite.All. Supported identities: user, service principal and managed identity.

## Limitations

The Share item is in Preview. For a share protected by an encrypted sensitivity label, the caller needs usage rights to remove the label, as configured in Microsoft Purview. The definition can be exported only once the share has at least one asset (Fabric 905) and at least one recipient (Fabric 908); before that the service refuses with 400 `VALIDATION_ERROR` ("A share must have at least one asset and one recipient before its definition can be exported."). A recipient must be an identity in another tenant: IQ Sharing supports cross-tenant sharing only. Other errors include `ShareDefinitionNotAvailable`, `OperationNotSupportedForItem` and `ItemNotFound`. No throttling limit is stated.
