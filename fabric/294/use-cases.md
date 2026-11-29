---
plane: Fabric
spotultra_id: "294"
operation_id: Items_GetEventstreamDefinition
capability: eventstream/eventstream/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 294 — Items_GetEventstreamDefinition

## 1. Reviewing an eventstream's internal structure before editing it

An engineer needs to make a change to an eventstream but first wants to see exactly how it's currently configured — its sources, transformations, and destinations. Retrieving the eventstream's definition returns the full configuration payload for review.

## 2. Exporting an eventstream's configuration for reuse

A team wants to replicate an existing eventstream's setup in another workspace. Retrieving the source eventstream's definition produces the payload that can be used as the basis for creating a matching eventstream elsewhere.

## 3. Preparing a definition update

A caller intends to modify part of an eventstream's configuration but needs the current definition as a starting point so the update doesn't overwrite unrelated parts. Retrieving the current definition supplies that baseline before submitting changes.
