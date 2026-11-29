---
plane: PowerBI
spotultra_id: "3"
operation_id: TemplateApps_CreateInstallTicket
capability: apps/template-app-install-ticket/create
method: POST
path: /v1.0/myorg/CreateTemplateAppInstallTicket
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 3 — TemplateApps_CreateInstallTicket

## Use this when

- A template app needs to be installed for an end-user through an automated flow rather than manually through AppSource or a direct link.
- An installation needs to be pre-configured with specific setup parameters before the end-user ever sees the app.
- A service principal-driven provisioning pipeline needs to generate install tickets for a template app on behalf of end-users.
- An install needs to be traceable afterward, using the ticket's ID to correlate with audit logs.
- A template app owned by one tenant needs to be installed into another tenant that has been granted access to it.
