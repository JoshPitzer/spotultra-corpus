---
plane: Fabric
spotultra_id: "127"
operation_id: PoolManagement_Create_Airflow_Pool_Template_(beta)
capability: apache-airflow-job/pool-templates/create
method: POST
path: /v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 127 — PoolManagement_Create_Airflow_Pool_Template_(beta)

## Operation

POST `/v1/workspaces/{workspaceId}/apacheAirflowJobs/poolTemplates?beta=true` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new Apache Airflow pool template in a workspace. The caller supplies the workspace and a request body describing the pool template's name, node size, compute scalability, and Apache Airflow job version, and a new pool template is created with those settings.

The request body requires a `name`, a `nodeSize`, a `computeScalability` object (minimum and maximum node count, each with a floor of 5), and an `apacheAirflowJobVersion`. This operation always creates a new pool template — it never modifies an existing one.

This is a beta API: it is provided for evaluation and development purposes only, may change based on feedback, and is not recommended for production use. Every call must pass `beta=true` as a query parameter or the request is rejected.

## What it returns or changes

A 201 Created response confirms creation and can have no response entity. Use the workspace’s pool-template list (fabric/126) to reconcile the uniquely named new template and obtain its id; do not resend a successful create to obtain a body. A Location header may also be returned. The change made is the addition of a new pool template to the workspace's set of available pool templates. There are no optional parameters beyond the required `beta=true` flag — every field in the request body (name, node size, compute scalability, Apache Airflow job version) is required.

## Who can call it and at what scope

The caller must have *admin* workspace role — the effect is scoped to the pool templates of that one workspace, not tenant-wide. The required delegated scope is `Workspace.ReadWrite.All`. Both user identities and service principal or managed identity callers are supported.

## Limitations

- The minimum node count in `computeScalability` is always 5.
- The `beta` query parameter must be set to `true` to call this API.
- This is a Beta release API: it may change and is not recommended for production use.
- Common error codes state `UnknownError` for general failures; no other specific error codes are documented for this operation.
