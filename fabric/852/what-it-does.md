---
plane: Fabric
spotultra_id: "852"
operation_id: Items_Delete_Ontology_Version_(beta)
capability: ontologies/ontology/delete-ontology-version
method: DELETE
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions/{versionId}?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 852 — Items_Delete_Ontology_Version_(beta)

## Operation

DELETE `/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions/{versionId}?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Permanently deletes one saved version of an ontology, a snapshot of its definition; the ontology itself and its current definition are not deleted.

## What it returns or changes

Deletes the version. A 200 response has no body. The deletion is permanent: the version cannot be restored afterwards.

## Who can call it and at what scope

Scoped to one version of one ontology in one workspace. The caller needs read and write permissions on the ontology. Delegated scope: Item.ReadWrite.All. No tenant setting is stated. Supported identities: user, service principal and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The Ontology item is in Preview. A 429 response carries a `Retry-After` header. Errors: `ItemNotFound` (the ontology does not exist or the caller has no access) and `ItemVersionNotFound`.
