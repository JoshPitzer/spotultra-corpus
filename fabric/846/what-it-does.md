---
plane: Fabric
spotultra_id: "846"
operation_id: Items_UpdateShareDefinition
capability: shares/share/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/shares/{shareId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 846 — Items_UpdateShareDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/shares/{shareId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Replaces the definition of a Share item, that is, its configured assets, recipients and policies.

The body requires `definition.parts` (each with `path`, a Base64 `payload` and `payloadType` `InlineBase64`). When the `updateMetadata` query parameter is true and the definition includes a `.platform` part, the share's item metadata is updated from it too.

## What it returns or changes

Overwrites the share's assets, recipients and policies. It can be long-running: 200 means done, with no body, and 202 means the update is in progress, with `Location`, `x-ms-operation-id` and `Retry-After` headers to track it.

## Who can call it and at what scope

Scoped to one share in one workspace. The caller needs read and write permission on the share. Delegated scope: Item.ReadWrite.All. Supported identities: user, service principal and managed identity.

## Limitations

The Share item is in Preview. The definition must include at least one asset, at least one recipient and at least one share policy, such as a `ShareExpiration` with a future UTC `expirationDateTime`. Without them the update fails with `VALIDATION_ERROR`, reported by the long-running operation: "At least one asset is required to initialize a share.", "At least one recipient is required to initialize a share." or "A share must have at least one policy." A share can have no policy (Fabric 911 can remove the last one), and Fabric 845 then exports a definition with an empty `sharePolicies`, so that definition cannot be written back unchanged. Other errors include `CorruptedPayload`, `ShareAssetNotFound`, `InvalidShareRecipient`, `InvalidExpirationDateTime` (an expiration date and time must be a future UTC value) and `ItemNotFound`. No throttling limit is stated.
