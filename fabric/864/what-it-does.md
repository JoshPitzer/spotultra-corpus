---
plane: Fabric
spotultra_id: "864"
operation_id: Items_Get_Ontology_Version_(beta)
capability: ontologies/ontology/get-ontology-version
method: GET
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions/{versionId}?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 864 — Items_Get_Ontology_Version_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions/{versionId}?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Gets the metadata of one saved version of an ontology: its name, description, when and by whom it was captured, and how. The snapshot content itself is not returned.

## What it returns or changes

A read. The 200 response is the version, with `id`, `displayName` (up to 100 characters), `description` (up to 500 characters), `createdDateTime` (when the version was captured), `createdBy` (the principal's `id`, `displayName` and `type`) and `creationSource` (`Manual` or `Automatic`).

## Who can call it and at what scope

Scoped to one version of one ontology in one workspace. The caller needs read and write permissions on the ontology, even though this is a read. Delegated scope: Item.ReadWrite.All. No tenant setting is stated. Supported identities: user, service principal and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The Ontology item is in Preview. A 429 response carries a `Retry-After` header. No version operation returns a version's snapshot content. Errors: `ItemNotFound` (the ontology does not exist or the caller has no access) and `ItemVersionNotFound`.
