---
plane: PowerBI
spotultra_id: "133"
operation_id: Groups_CreateGroup
capability: workspaces-folders/workspaces/create
method: POST
path: /v1.0/myorg/groups
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 133 — Groups_CreateGroup

## 1. Creating a workspace for a reporting team

A BI team needs a new place to publish and share their reports and dashboards separate from other teams' content. Calling this operation with the team's chosen name creates a fresh workspace/group ready to receive Power BI content right away.

## 2. Automating workspace creation from an app

A line-of-business application uses a service principal to provision a new Power BI workspace whenever a new project is registered in its own system. This operation lets the service principal create that workspace directly through the Power BI REST API without a person doing it manually in the portal.

## 3. Quickly spinning up a workspace without capacity planning

A team wants a workspace right away and doesn't need to decide on a dedicated capacity or domain assignment at the moment of creation — those can be handled later. Supplying just a name to this operation creates the workspace immediately, deferring any capacity or domain decisions.
