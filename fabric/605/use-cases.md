---
plane: Fabric
spotultra_id: "605"
operation_id: Items_CreateSparkJobDefinition
capability: spark/spark-job-definition/create
method: POST
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 605 — Items_CreateSparkJobDefinition

## 1. Packaging a new batch Spark job for reuse

A data engineer has a Spark script that needs to run repeatedly on a Fabric capacity and wants it to exist as a first-class, reusable item in the workspace rather than being re-uploaded each time. Creating a spark job definition with a display name and its main script as the public definition establishes that reusable item.

## 2. Standing up a new workspace's Spark workloads from a template

A platform team is provisioning a new workspace for a project and needs to create several spark job definitions that mirror jobs used elsewhere, each with its own display name, description, and folder placement. This operation creates each item directly from the desired configuration.

## 3. Creating a placeholder job definition before the code is finalized

A team wants to reserve a named spark job definition item in the workspace early in a project, before the Spark code itself is ready, so downstream automation (like scheduling) can reference a stable item ID. Creating the item with just a `displayName` and adding the definition later accomplishes this.
