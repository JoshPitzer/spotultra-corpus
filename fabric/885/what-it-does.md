---
plane: Fabric
spotultra_id: "885"
operation_id: Items_Update_Ontology_Version_(beta)
capability: ontologies/ontology/update-ontology-version
method: PATCH
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions/{versionId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 885 — Items_Update_Ontology_Version_(beta)

## Operation

PATCH `/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions/{versionId}?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Updates the display name, the description, or both, of one saved version of an ontology; the snapshot content is not changed.

The body takes `displayName` (up to 100 characters) and `description` (up to 500 characters); both are optional, but an empty request is rejected.

## What it returns or changes

Changes the version's label. The 200 response is the updated version, with `id`, `displayName` (up to 100 characters), `description` (up to 500 characters), `createdDateTime` (when the version was captured), `createdBy` (the principal's `id`, `displayName` and `type`) and `creationSource` (`Manual` or `Automatic`).

## Who can call it and at what scope

Scoped to one version of one ontology in one workspace. The caller needs read and write permissions on the ontology. Delegated scope: Item.ReadWrite.All. No tenant setting is stated. Supported identities: user, service principal and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The Ontology item is in Preview. A 429 response carries a `Retry-After` header. The version's content, creation time, author and source cannot be changed. Errors: `ItemNotFound` (the ontology does not exist or the caller has no access), `ItemVersionNotFound` and `InvalidInput` (an empty or invalid request).
