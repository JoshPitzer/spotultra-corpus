---
plane: PowerBI
spotultra_id: "141"
operation_id: Dashboards_AddDashboardInGroup
capability: dashboards/dashboards/create
method: POST
path: /v1.0/myorg/groups/{groupId}/dashboards
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 141 — Dashboards_AddDashboardInGroup

## 1. Starting a new team dashboard

A team lead wants to begin organizing a new set of shared visuals under a dashboard named "SalesMarketing" inside their team's workspace. This operation creates the empty dashboard shell in that specific workspace, ready for tiles to be pinned onto it.

## 2. Provisioning a dashboard for a customer workspace

A multi-tenant embedded app, authenticating as a service principal profile, needs to create a new dashboard inside a specific customer's workspace. This operation creates the empty dashboard in that workspace on the app's behalf.

## 3. Setting up a shared dashboard ahead of a launch

Ahead of rolling out reports to a shared team workspace, an admin creates a fresh, named dashboard in that workspace to pin visuals into. This operation provisions that empty dashboard by name and workspace ID.
