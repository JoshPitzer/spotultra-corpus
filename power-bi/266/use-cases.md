---
plane: PowerBI
spotultra_id: "266"
operation_id: Pipelines_UpdatePipelineUser
capability: user-access/pipeline-access/grant
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/users
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 266 — Pipelines_UpdatePipelineUser

## 1. Adding a new admin to a deployment pipeline

A pipeline owner wants a colleague to help manage a Power BI deployment pipeline they already administer. Granting the colleague's user access right on the pipeline gives them admin rights immediately.

## 2. Letting an automated process promote content

A team wants a service principal to promote reports and datasets between pipeline stages without manual approval each time. Granting the service principal access on the pipeline gives the automation the rights it needs.

## 3. Sharing pipeline management with a whole team

Rather than adding each teammate individually, an administrator wants every member of a security group to be able to manage a deployment pipeline. Granting access to the group's identifier extends admin rights to everyone in it at once.
