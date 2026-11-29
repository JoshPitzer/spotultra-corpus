---
plane: Fabric
spotultra_id: "407"
operation_id: Items_UpdateKQLQueryset
capability: kql/kql-queryset/update
method: PATCH
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 407 — Items_UpdateKQLQueryset

## 1. Renaming a KQL queryset

A KQL queryset was originally saved with a placeholder or unclear name, and a person wants to give it a name that reflects what it's actually used for. Updating the queryset's `displayName` renames it without touching its saved queries.

## 2. Adding or correcting a description

A team wants their KQL querysets to carry a short description explaining their purpose, but an existing item has no description or an outdated one. Updating the `description` field brings it up to date.

## 3. Standardizing names across a workspace

Someone cleaning up a workspace wants its KQL querysets to follow a consistent naming convention. Updating each queryset's `displayName` in turn brings the workspace's items into line, one item at a time.
