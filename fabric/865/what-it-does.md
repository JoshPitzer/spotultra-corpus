---
plane: Fabric
spotultra_id: "865"
operation_id: Items_List_Ontology_Versions_(beta)
capability: ontologies/ontology/list-ontology-versions
method: GET
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 865 — Items_List_Ontology_Versions_(beta)

## Operation

GET `/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/versions?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Lists the saved versions of an ontology, newest first, with each version's metadata; the snapshot content is not returned.

## What it returns or changes

A read. The 200 response has a `value` array ordered from newest to oldest, each version with `id`, `displayName` (up to 100 characters), `description` (up to 500 characters), `createdDateTime` (when the version was captured), `createdBy` (the principal's `id`, `displayName` and `type`) and `creationSource` (`Manual` or `Automatic`). Results are paged: pass the returned `continuationToken` (or follow `continuationUri`) to get the next page.

## Who can call it and at what scope

Scoped to one ontology in one workspace. The caller needs read and write permissions on the ontology, even though this is a read. Delegated scope: Item.ReadWrite.All. No tenant setting is stated. Supported identities: user, service principal and managed identity.

## Limitations

This is a Beta release for evaluation and development only: callers must pass `beta=true`, the API may change, and it is not recommended for production use. The Ontology item is in Preview. A 429 response carries a `Retry-After` header. An ontology holds at most 50 versions. Errors: `ItemNotFound` (the ontology does not exist or the caller has no access).
