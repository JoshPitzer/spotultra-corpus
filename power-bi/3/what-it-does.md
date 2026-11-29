---
plane: PowerBI
spotultra_id: "3"
operation_id: TemplateApps_CreateInstallTicket
capability: apps/template-app-install-ticket/create
method: POST
path: /v1.0/myorg/CreateTemplateAppInstallTicket
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 3 — TemplateApps_CreateInstallTicket

## Operation

POST `/v1.0/myorg/CreateTemplateAppInstallTicket` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation generates an installation ticket used by the automated install flow for a Power BI template app. The caller supplies one or more install detail entries, each identifying the template app by its `appId`, the secure `packageKey` for the specific app version, the `ownerTenantId` of the tenant that owns the template app, and optionally a set of configuration name-value pairs to pre-populate the app's automated setup.

## What it returns or changes

No tenant state changes; a ticket is generated. The response is an `InstallTicket` containing the `ticket` string itself, a `ticketId` that can be correlated with the generate-ticket call through audit logs, and an `expiration` timestamp marking when the ticket stops being usable.

## Who can call it and at what scope

The caller must authenticate as a service principal — user authentication is not supported for this operation. The generated ticket is scoped to the specific template app and owning tenant named in the request, not to the calling tenant broadly. No delegated scope beyond service principal authentication is documented for this operation.

## Limitations

The tenant making the call must own the specified template app. The template app must either be published to Microsoft AppSource, or both the ticket creator and the end-user installing with the ticket must have explicit access to the app. Every query parameter defined for the install ticket's configuration must be set — partial configuration is not accepted. Documented error responses include ownership validation failure (401) and invalid ticket configuration (400).
