---
plane: Fabric
spotultra_id: "409"
operation_id: Items_UpdateKQLQuerysetDefinition
capability: kql/kql-queryset/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 409 — Items_UpdateKQLQuerysetDefinition

## 1. Deploying an updated set of queries

A team has refined the queries in a KQL queryset outside of Fabric and wants the live item in the workspace to reflect that new content. Overriding the definition replaces the queryset's tabs and data sources with the new version in one call.

## 2. Syncing from a source-controlled copy

A workspace's KQL queryset is tracked through Git integration, and a change made in the repository needs to be pushed into the live Fabric item. Overriding the definition with the source-controlled content, optionally updating metadata from its `.platform` file, brings the item back in sync.

## 3. Restoring a queryset after unwanted changes

A KQL queryset's saved queries were altered in a way that needs to be undone, and a known-good copy of its definition is available. Overriding the definition with that known-good copy restores the queryset's content.
