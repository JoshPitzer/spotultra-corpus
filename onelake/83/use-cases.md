---
plane: OneLake
spotultra_id: "83"
operation_id: Service_ListContainers
capability: onelake/storage-blob/service-list-containers
method: GET
path: /
host: api.onelake.fabric.microsoft.com
is_write: false
document: use-cases
---

# OneLake 83 — Service_ListContainers

## 1. Pick a workspace in a Blob-based file browser

A storage browser built on the Blob API calls onelake/83 to show the user's workspaces by name. When the user opens one, it takes that entry's `WorkspaceObjectId` and lists the workspace's items with onelake/73 and `delimiter=/`.

## 2. Find the workspace id from a name

An agent is asked to read a file in the workspace "Sales Analytics" but has only a Storage token. It lists workspaces with onelake/83 and `prefix=Sales`, takes the matching entry's `WorkspaceObjectId`, and uses it as `workspaceGUID` for onelake/72 and onelake/43.

## 3. Record each workspace's regional endpoint

A data-residency review pages through every workspace with onelake/83 (`maxresults`, then `marker` set to each `NextMarker`) and records each `RegionalServiceEndpoint`, so that tools configured outside the corpus can use the regional host for each workspace.
