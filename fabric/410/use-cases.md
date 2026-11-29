---
plane: Fabric
spotultra_id: "410"
operation_id: Items_ListLakehouses
capability: lakehouse/lakehouse/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 410 — Items_ListLakehouses

## 1. Taking inventory of a workspace's lakehouses

A workspace viewer wants to know what data assets already exist in a workspace before deciding whether to create a new one. Listing the lakehouses in the workspace shows every existing lakehouse's name, description, and OneLake paths in one call, so the viewer can confirm nothing similar already exists and avoid duplicating work.

## 2. Finding a lakehouse's ID from its name

Someone knows a lakehouse by its display name but needs its ID to perform a follow-up action such as retrieving its properties or its definition. Listing the workspace's lakehouses and matching on display name is the way to resolve the name to the ID needed for the next call.

## 3. Auditing SQL endpoint provisioning status across a workspace

A workspace owner wants to confirm that every lakehouse's SQL analytics endpoint finished provisioning successfully. Listing the lakehouses returns each one's `sqlEndpointProperties`, including its `provisioningStatus`, letting the owner spot any lakehouse still in progress or that failed to provision without having to check each one individually.
