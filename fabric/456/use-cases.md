---
plane: Fabric
spotultra_id: "456"
operation_id: Items_UpdateMirroredCatalogDefinition
capability: mirroring/mirrored-catalog/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 456 — Items_UpdateMirroredCatalogDefinition

## 1. Adding new tables to an existing mirror

A finance team adds a new Payables table to their Dremio namespace and wants it mirrored into the existing Fabric Mirrored Catalog. They submit an updated definition with the new table added to the `mountedTables` list, so the catalog now includes it.

## 2. Deploying a definition from source control

A platform team manages Mirrored Catalog definitions as files in a git repository as part of CI/CD. They push the reviewed definition file to the item using this operation, with `updateMetadata` set to true so the item's display name and description also sync from the included `.platform` file.

## 3. Narrowing the mirrored scope

A team decides a Mirrored Catalog is pulling in more namespaces than needed and wants to trim it down to only the tables still in active use. They submit a revised definition that removes the unneeded mounted tables while keeping the source connection unchanged.
