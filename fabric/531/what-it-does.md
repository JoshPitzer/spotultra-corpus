---
plane: Fabric
spotultra_id: "531"
operation_id: Items_UpdateOntology
capability: ontologies/ontology/update
method: PATCH
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 531 — Items_UpdateOntology

## Operation

PATCH `/v1/workspaces/{workspaceId}/ontologies/{ontologyId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the basic properties of one specific Ontology item, identified by its ID within the specified workspace. The request body accepts only `displayName` and `description` — there is no field in this operation's request for the ontology's definition content (its entity types, properties, and relationships). Updating the ontology's definition is a separate operation; this one covers only the item's name and description.

## What it returns or changes

On success, the response is `200 OK` with the updated `Ontology` object reflecting the new `displayName` and/or `description`. This is a write: it changes the ontology's stored metadata in the workspace.

## Who can call it and at what scope

The effect is scoped to the single ontology named in the path, not to the workspace or tenant. The caller must have *read and write* permissions for the ontology. The required delegated scope is Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The display name starts with a letter, holds only letters, numbers and underscores, and is shorter than 100 characters. This API is part of a Preview release. A `429` response includes a `Retry-After` header. Common error codes: `ItemNotFound` and `InvalidRequest`.
