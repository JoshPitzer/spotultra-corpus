---
plane: Fabric
spotultra_id: "527"
operation_id: Items_ListOntologies
capability: ontologies/ontology/list
method: GET
path: /v1/workspaces/{workspaceId}/ontologies
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 527 — Items_ListOntologies

## Operation

GET `/v1/workspaces/{workspaceId}/ontologies` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of Ontology items that exist in a specified Fabric workspace. The Ontology item is currently a Preview feature: it digitally represents an enterprise vocabulary and semantic layer — entity types, their properties, and the relationships between them — that unifies meaning across domains and OneLake data sources.

By default the list covers the ontologies in the workspace and in every nested folder beneath it, controlled by the `recursive` query parameter (true by default). The optional `rootFolderId` parameter narrows the listing to a specific folder instead of the whole workspace. The operation supports pagination through an optional `continuationToken` query parameter for workspaces with many ontologies.

## What it returns or changes

The response is an `Ontologies` object whose `value` array holds one entry per ontology, each with `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`. When more results remain, the response also carries `continuationToken` and `continuationUri` for retrieving the next page. This is a read: it does not change any tenant or workspace state.

## Who can call it and at what scope

This operation is scoped to the single workspace named in the path, not tenant-wide: it lists only the ontologies in that workspace (optionally narrowed further to one folder). The caller must have a *viewer* workspace role. The required delegated scopes are Workspace.Read.All or Workspace.ReadWrite.All. Supported identities are user, service principal, and managed identity.

## Limitations

This API is part of a Preview release. The service enforces a rate limit; a `429` response includes a `Retry-After` header indicating how long to wait before retrying. The common error code `InvalidItemType` can be returned.
