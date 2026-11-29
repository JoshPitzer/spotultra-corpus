---
plane: Fabric
spotultra_id: "249"
operation_id: Published_ExportExternalLibraries
capability: spark/published/export-external-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/libraries/exportExternalLibraries
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 249 — Published_ExportExternalLibraries

## Operation

GET `/v1/workspaces/{workspaceId}/environments/{environmentId}/libraries/exportExternalLibraries` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation exports the external libraries published to a specific Fabric environment item as a `YML` file. It is scoped to one environment identified by `workspaceId` and `environmentId`, and it reflects the environment's published state — the external (feed-based) libraries that are currently live, not staged changes awaiting publish.

Unlike a listing operation that returns structured JSON, this operation produces a downloadable `YML` document body containing the external library definitions, suitable for saving, sharing, or reapplying as a feed-library specification.

## What it returns or changes

The successful response body is the exported `YML` content itself (`application/octet-stream`), not a JSON object with a defined schema — there is no `libraries` array or similar field to inspect. This is a read operation: it does not change any tenant, workspace, or environment state. If the environment has no published external libraries, the documented error code `EnvironmentLibrariesNotFound` is returned.

## Who can call it and at what scope

The result is scoped to the single environment item identified in the request, not to the whole workspace or tenant. The caller needs read permission for the environment item. The required delegated scopes are Item.Read.All, Item.ReadWrite.All, Environment.Read.All, or Environment.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

None stated beyond the documented error code for an environment with no published external libraries. No pagination, rate limit, or beta/preview notice is stated for this operation in the spec or documentation.
