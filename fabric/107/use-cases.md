---
plane: Fabric
spotultra_id: "107"
operation_id: Workspaces_CreateWorkspace
capability: workspaces-folders/workspaces/create
method: POST
path: /v1/workspaces
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 107 — Workspaces_CreateWorkspace

## 1. Standing up a workspace for a new project

A data team is kicking off a new analytics project and needs a dedicated place to build lakehouses, notebooks, and reports without mixing them into an existing workspace. Creating a new workspace gives the project a clean, named container from day one, and lets the team assign it straight to the capacity that will run its workloads.

## 2. Onboarding a new department into Fabric

An organization is bringing a new department onto Fabric and wants that department's items isolated in their own workspace, placed under the right domain for governance purposes. Creating the workspace with a `domainId` at the time of creation puts it under the correct governance grouping immediately, rather than requiring a follow-up move.

## 3. Automating workspace provisioning for new teams

A platform team automates the process of spinning up a new workspace whenever a new team is registered, so every team gets a consistently named, capacity-assigned workspace without manual setup. Calling this operation programmatically with the team's name as the display name and their assigned capacity's ID handles the provisioning step in one call.
