---
plane: Fabric
spotultra_id: "408"
operation_id: Items_GetKQLQuerysetDefinition
capability: kql/kql-queryset/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 408 — Items_GetKQLQuerysetDefinition

## 1. Exporting a queryset's saved queries

A person wants to back up or archive the actual KQL queries and tabs saved inside a queryset before a project wraps up. Retrieving the definition returns the full content, including each query tab and the data sources it references.

## 2. Reviewing content before making a change

Before overwriting a KQL queryset's content, someone wants to see exactly what it currently contains so they don't lose anything unintentionally. Retrieving the definition shows the current state of every part before any change is made.

## 3. Comparing a queryset against a source-controlled copy

A team using Git integration wants to check whether a KQL queryset's live content in the workspace matches what's checked into their repository. Retrieving the definition returns the same structure — query tabs, data sources, and `.platform` metadata — that can be compared against the source-controlled version.
