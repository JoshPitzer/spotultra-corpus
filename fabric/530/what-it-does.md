---
plane: Fabric
spotultra_id: "530"
operation_id: Items_GetOntology
capability: ontologies/ontology/get
method: GET
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 530 — Items_GetOntology

## Operation

GET `/v1/workspaces/{workspaceId}/ontologies/{ontologyId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the basic properties of one specific Ontology item, identified by its ID within the specified workspace. It reads the item-level metadata about the ontology — its name, description, and related identifiers — rather than the detailed content of the ontology's definition (its entity types, properties, and relationships).

## What it returns or changes

The response is a `200 OK` with an `Ontology` object containing `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`. This is a read: it does not change any tenant or workspace state.

## Who can call it and at what scope

The read is scoped to the single ontology named in the path, not to the workspace or tenant. The caller must have *read* permissions for the ontology. The required delegated scopes are Item.Read.All or Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This API is part of a Preview release. A `429` response includes a `Retry-After` header. The common error code `ItemNotFound` can be returned.
