---
plane: Fabric
spotultra_id: "413"
operation_id: Items_GetLakehouse
capability: lakehouse/lakehouse/get
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 413 — Items_GetLakehouse

## 1. Looking up a lakehouse's OneLake paths before writing data

A notebook author needs the exact OneLake tables and files paths for a specific lakehouse before pointing a Spark job at it. Retrieving that one lakehouse's properties returns those paths directly, without scanning the whole workspace.

## 2. Confirming SQL endpoint readiness for a specific lakehouse

After creating a lakehouse, someone wants to know whether its SQL analytics endpoint has finished provisioning before running queries against it. Retrieving that lakehouse's properties shows the endpoint's provisioning status and connection string once it's ready.

## 3. Checking a lakehouse's sensitivity label before sharing it

Before granting another team access to a lakehouse, an owner wants to confirm what sensitivity label, if any, is currently applied to it. Retrieving the lakehouse's properties surfaces the applied sensitivity label so the owner can decide whether sharing is appropriate.
