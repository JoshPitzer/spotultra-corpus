---
plane: Fabric
spotultra_id: "22"
operation_id: Connections_AddConnectionRoleAssignment
capability: user-access/connection-role-assignments/add
method: POST
path: /v1/connections/{connectionId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 22 — Connections_AddConnectionRoleAssignment

## 1. Onboarding a new team member to a shared connection

A project lead adds a newly joined analyst to the team's shared data source connection so the analyst can start building reports immediately. Granting the User role on the connection gives the analyst exactly the access needed without waiting on a broader provisioning process.

## 2. Letting a group reshare a connection

An owner of a widely used connection wants a specific group of power users to be able to grant access to others themselves, instead of routing every request through the owner. Granting that group the UserWithReshare role lets its members extend access on their own.

## 3. Connecting a service principal to an automated pipeline

A data engineer registers a service principal that will run a scheduled pipeline needing to read through a particular connection. Adding a role assignment for that service principal gives the automation exactly the access it needs to operate unattended.
