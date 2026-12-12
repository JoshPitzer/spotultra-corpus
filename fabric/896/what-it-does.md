---
plane: Fabric
spotultra_id: "896"
operation_id: Items_Restore_Ontology_Version_(beta)
capability: ontologies/ontology/restore-ontology-version
method: POST
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions/{versionId}/restore?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 896 — Items_Restore_Ontology_Version_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions/{versionId}/restore?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Restores a saved version of an ontology by overwriting the ontology's current definition with the snapshot stored in that version.

The body is optional and takes `options`, an object of import options defined by the item type that control how the stored definition is applied. If the restore needs options that were not given, it fails with an error that names them, and the request can be sent again with them.

## What it returns or changes

Replaces the ontology's current definition. It is long-running: 200 means the restore is complete, with no body, and 202 means it is in progress, with `Location`, `x-ms-operation-id` and `Retry-After` headers to track it.

## Who can call it and at what scope

Scoped to one ontology in one workspace. The caller needs read and write permissions on the ontology. Delegated scope: Item.ReadWrite.All. No tenant setting is stated. Supported identities: user, service principal and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The Ontology item is in Preview. A 429 response carries a `Retry-After` header. The current definition is overwritten; capture it first with fabric/897 if it may be needed. The spec copy does not list the import options. Errors: `ItemNotFound` (the ontology does not exist or the caller has no access), `ItemVersionNotFound`, `RequiredOptionsMissing` and `InvalidOptions` (an option name or value is invalid).
