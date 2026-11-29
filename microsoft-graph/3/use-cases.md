---
plane: Graph
spotultra_id: "3"
operation_id: Graph_ListServicePrincipals
capability: directory/principals/list-service-principals
method: GET
path: /v1.0/servicePrincipals
host: graph.microsoft.com
is_write: false
document: use-cases
---

# Graph 3 — Graph_ListServicePrincipals

## 1. Giving an automation identity a role

A team runs deployments with a service principal and wants it to have the Contributor role on a workspace. The role assignment takes the service principal's object ID, so it is looked up by display name and its `id` is read.

## 2. Object ID or application ID

An engineer has the client ID from an app registration. The role assignment needs the object ID instead; the list shows both for the same service principal.

## 3. Several apps with one name

Two service principals carry the same display name. Listing them shows both with their application IDs, so the intended one can be chosen instead of guessed.
