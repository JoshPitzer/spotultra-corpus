---
plane: Fabric
spotultra_id: "231"
operation_id: Items_DeleteDigitalTwinBuilderFlow
capability: ontologies/digital-twin-builder-flow/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 231 — Items_DeleteDigitalTwinBuilderFlow

## 1. Retiring a flow that's no longer scheduled

A schedule for a mapping operation has been removed, and the digital twin builder flow that was created for it now sits unused in the workspace. The caller deletes the flow by ID, using the default soft delete so it can still be recovered for a short time if needed.

## 2. Permanently clearing out an obsolete flow

An organization runs a cleanup pass on a workspace and wants old, unused Digital Twin Builder Flow items gone for good, with no chance of accidental recovery. The caller deletes each flow with `hardDelete=true` to remove it permanently.

## 3. Removing flows before decommissioning a Digital Twin Builder item

Before archiving a Digital Twin Builder item, a workspace owner wants its child flow items cleared out first as part of an orderly teardown. Each associated Digital Twin Builder Flow is deleted individually by ID ahead of removing the parent item.
