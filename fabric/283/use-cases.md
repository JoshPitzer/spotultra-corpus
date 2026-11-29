---
plane: Fabric
spotultra_id: "283"
operation_id: Items_GetEventhouseDefinition
capability: eventhouse/eventhouse/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 283 — Items_GetEventhouseDefinition

## 1. Exporting an eventhouse's configuration for backup

A team wants to keep a record of an eventhouse's exact configuration outside of Fabric, in case it needs to be restored later. Retrieving the eventhouse's definition captures its parts and payloads in a form that can be stored and replayed.

## 2. Recreating an eventhouse's setup in another workspace

A person needs to reproduce an eventhouse's configuration in a different workspace, matching the original as closely as possible. Fetching the source eventhouse's definition provides the exact parts needed to create an equivalent eventhouse elsewhere.

## 3. Reviewing an eventhouse's configuration before making a change

Before modifying an eventhouse's definition, an engineer wants to see exactly what it currently contains so the change can be applied correctly. Retrieving the current definition gives a precise baseline to compare against and build on.
