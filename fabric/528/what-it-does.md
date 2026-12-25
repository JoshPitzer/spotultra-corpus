---
plane: Fabric
spotultra_id: "528"
operation_id: Items_CreateOntology
capability: ontologies/ontology/create
method: POST
path: /v1/workspaces/{workspaceId}/ontologies
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 528 — Items_CreateOntology

## Operation

POST `/v1/workspaces/{workspaceId}/ontologies` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new Ontology item in the specified Fabric workspace. The Ontology item is a Preview feature representing an enterprise vocabulary and semantic layer — entity types, properties, and relationships — that unifies meaning across domains and OneLake sources.

Creation only requires a `displayName`; `description`, a full `definition` (the ontology's entity types and other definition parts), and `sensitivityLabelSettings` are all optional. This means the operation supports creating an empty-shell ontology with just a name, or creating one with its full definition supplied upfront in the same call. Because provisioning an ontology can take time, this operation supports the long-running-operation (LRO) pattern: it can complete synchronously or return an in-progress status that the caller tracks separately.

## What it returns or changes

On synchronous completion, the response is `201 Created` with the new `Ontology` object (its `id`, `displayName`, `description`, `type`, `workspaceId`, and, if applicable, `sensitivityLabel`). When provisioning takes longer, a `202 Accepted` response is returned instead, with `Location` and `x-ms-operation-id` headers for tracking the operation and a `Retry-After` header. This is a write: it creates a new item in the workspace.

## Who can call it and at what scope

The effect is scoped to the single workspace named in the path: the new ontology is created there, not tenant-wide. The caller must have a *contributor* workspace role. The required delegated scope is Item.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

The display name starts with a letter, holds only letters, numbers and underscores, and is shorter than 100 characters. This API is part of a Preview release. To create an ontology, the workspace must be on a supported Fabric capacity. A `429` response includes a `Retry-After` header. Common error codes: `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`, and `WorkspaceItemsLimitExceeded`.
