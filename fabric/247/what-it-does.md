---
plane: Fabric
spotultra_id: "247"
operation_id: Items_UpdateEnvironment
capability: spark/environment/update
method: PATCH
path: /v1/workspaces/{workspaceId}/environments/{environmentId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 247 — Items_UpdateEnvironment

## Operation

PATCH `/v1/workspaces/{workspaceId}/environments/{environmentId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the item-level properties of one specific environment: its `displayName` and/or its `description`. It does not touch the environment's actual code or definition content (Spark libraries, Spark settings, custom files) — only the metadata that identifies and describes the item itself.

## What it returns or changes

The response is `200 OK` with the updated `Environment` object, reflecting the new `displayName` and/or `description`. This operation changes tenant state: it modifies the named environment's stored display name and/or description in place. The description has a maximum length of 256 characters.

## Who can call it and at what scope

The change is scoped to the single named environment, not to the workspace or tenant as a whole. The caller must have *read and write* permissions for that environment. The required delegated scopes are Environment.ReadWrite.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

A 429 response includes a `Retry-After` header indicating how long to wait before retrying. Common error codes include `ItemNotFound` (the requested item was not found) and `InvalidRequest` (invalid update request). No other rate limits, preview/beta flags, or plan restrictions are stated.
