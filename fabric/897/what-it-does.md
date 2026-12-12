---
plane: Fabric
spotultra_id: "897"
operation_id: Items_Create_Ontology_Version_(beta)
capability: ontologies/ontology/create-ontology-version
method: POST
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 897 — Items_Create_Ontology_Version_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates a version of an ontology by capturing its current definition as a saved snapshot that can later be restored.

The body needs `displayName` (up to 100 characters; it need not be unique) and can include `description` (up to 500 characters) and `creationSource` (`Manual` or `Automatic`). Each request creates a new, distinct version, even when the name and content match an existing one.

## What it returns or changes

Adds a version to the ontology; the ontology's definition is not changed. It is long-running: 201 returns the new version, with `id`, `displayName` (up to 100 characters), `description` (up to 500 characters), `createdDateTime` (when the version was captured), `createdBy` (the principal's `id`, `displayName` and `type`) and `creationSource` (`Manual` or `Automatic`), and 202 means creation is in progress, with `Location`, `x-ms-operation-id` and `Retry-After` headers to track it; the result is available when the operation completes.

## Who can call it and at what scope

Scoped to one ontology in one workspace. The caller needs read and write permissions on the ontology. Delegated scope: Item.ReadWrite.All. No tenant setting is stated. Supported identities: user, service principal and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The Ontology item is in Preview. A 429 response carries a `Retry-After` header. An ontology can hold at most 50 versions; beyond that the call fails with `ItemVersionLimitExceeded`, and an old version must be deleted with fabric/852. Other errors: `ItemNotFound` (the ontology does not exist or the caller has no access).
