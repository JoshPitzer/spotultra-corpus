---
plane: Fabric
spotultra_id: "250"
operation_id: Published_ListLibraries
capability: spark/published/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/libraries?beta=false
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 250 — Published_ListLibraries

## 1. Confirming a library made it into the published environment

A data engineer published a new `.whl` package to a Spark environment and wants to confirm the publish actually completed before pointing production notebooks at it. Listing the environment's published libraries shows the current live set, confirming the package is there.

## 2. Auditing dependencies before scheduling a job

A workspace owner is about to schedule a batch job against a shared Spark environment and wants to know what libraries the job will have available. Listing the published libraries gives a complete inventory of custom and external packages already live in that environment.

## 3. Comparing library sets across two environments

An administrator suspects a "dev" and "prod" environment have drifted apart in their available packages. By listing the published libraries in each environment and comparing the results, they can identify exactly which libraries are missing or extra in one versus the other.
