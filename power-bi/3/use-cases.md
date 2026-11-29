---
plane: PowerBI
spotultra_id: "3"
operation_id: TemplateApps_CreateInstallTicket
capability: apps/template-app-install-ticket/create
method: POST
path: /v1.0/myorg/CreateTemplateAppInstallTicket
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 3 — TemplateApps_CreateInstallTicket

## 1. Automating template app rollout for new customers

A software vendor onboards a new customer tenant and wants their Power BI template app installed automatically as part of provisioning, without the customer manually finding and installing it from AppSource. Generating an install ticket produces a ticket the automated install flow can consume.

## 2. Pre-configuring an app's setup parameters

A template app requires certain configuration values, like a data source name or region, to work correctly once installed. Generating an install ticket with a configuration dictionary lets those values be set automatically as part of installation, skipping manual setup screens.

## 3. Auditing who triggered an installation

A vendor needs to trace which provisioning run caused a particular template app installation, for support or compliance purposes. The install ticket's `ticketId` can be matched against audit logs to identify the operation that generated it.
