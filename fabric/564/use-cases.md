---
plane: Fabric
spotultra_id: "564"
operation_id: Items_GetReflexDefinition
capability: reflexes/reflex/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 564 — Items_GetReflexDefinition

## 1. Backing up a Reflex item's configuration before a risky change

Before a team modifies a Reflex item's rules, they want a copy of its current configuration in case the change needs to be reverted. Getting the item's definition returns its full content parts, which can be stored aside as a backup.

## 2. Migrating a Reflex item's configuration to another workspace

A team wants to recreate a Reflex item in a different workspace exactly as it's configured in the source workspace. Getting the source item's definition provides the exact content parts needed to create a matching item elsewhere.

## 3. Auditing what a Reflex item actually monitors

A reviewer needs to verify precisely what data sources and rules a specific Reflex item is configured with, beyond what its display name and description suggest. Getting the item's definition exposes the underlying configuration for review.
