---
plane: Fabric
spotultra_id: "16"
operation_id: Connections_CreateConnection
capability: connections/connections/create
method: POST
path: /v1/connections
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 16 — Connections_CreateConnection

## 1. Registering a new cloud data source

A team is connecting a new SQL database hosted in the cloud for the first time. No existing connection points at it, so they create a shareable cloud connection with the server and database parameters and the credentials needed to authenticate, making it available for semantic models and dataflows to bind to.

## 2. Standing up an on-premises gateway connection

An engineer needs Fabric to reach a database that sits behind the company's on-premises data gateway. They create a connection under that gateway's ID, supplying the Windows or basic credentials the gateway will use to authenticate on their behalf.

## 3. Provisioning connections as part of environment setup

An automation script is standing up a new environment and needs to create the data source connections that environment depends on, rather than requiring someone to click through the portal to set each one up by hand.
