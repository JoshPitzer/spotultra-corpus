---
plane: Fabric
spotultra_id: "759"
operation_id: Discovery_ListScopes
capability: mirroring/discovery/list-scopes
method: GET
path: /v1/workspaces/{workspaceId}/catalogmirroring/scopes
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 759 — Discovery_ListScopes

## 1. Choosing a scope for a new mirrored catalog

An engineer has a connection to an Iceberg REST catalog and wants to mirror one part of it. They call `fabric/759` with the `connectionId` and `recursive=true`, pick a namespace marked `Selectable`, and use its `fullyQualifiedScope` when creating the item with `fabric/448`.

## 2. Drilling into a large catalog level by level

The source catalog has thousands of namespaces, so a recursive listing is too large. The engineer calls `fabric/759` without `parent` to get the root, then again with `parent=Finance` and `parent=Finance&parent=EU` to walk down one branch until a selectable namespace appears.

## 3. Preparing a partial, table-level mirror

A team wants only a few tables. They find the selectable scope with `fabric/759`, list its tables with `fabric/760`, and write the chosen tables into the mirrored catalog definition with `fabric/456`.
