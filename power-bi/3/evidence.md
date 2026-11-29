---
plane: PowerBI
spotultra_id: "3"
operation_id: TemplateApps_CreateInstallTicket
capability: apps/template-app-install-ticket/create
method: POST
path: /v1.0/myorg/CreateTemplateAppInstallTicket
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 3 — TemplateApps_CreateInstallTicket

## Spec source

`tools/sources/authoring/apps/actions/template-app-install-ticket.json` — the operation located by `"x-spotultra-spotultra-id": "3"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/template-app-install-ticket.json` (spec record)

"Generates an installation ticket for the automated install flow of the specified template app." (`paths["/v1.0/myorg/CreateTemplateAppInstallTicket"]["post"].summary`)
Permissions: "The caller must use service principal for authentication." (`paths["/v1.0/myorg/CreateTemplateAppInstallTicket"]["post"].description`)
Limitations: "The tenant making this API call must own the specified template app." (`paths["/v1.0/myorg/CreateTemplateAppInstallTicket"]["post"].description`); "The template app must either be published to Microsoft AppSource, or, both the ticket creator and the end-user installing with the ticket must have explicit access to the app." (`paths["/v1.0/myorg/CreateTemplateAppInstallTicket"]["post"].description`); "All query parameters in the install ticket must be configured." (`paths["/v1.0/myorg/CreateTemplateAppInstallTicket"]["post"].description`)
Request body (`CreateInstallTicketRequest`): `installDetails` — array of `TemplateAppInstallDetails`, each with `appId` (uuid, required) — "The unique ID of the Power BI template app" (`definitions["TemplateAppInstallDetails"].properties.appId.description`); `packageKey` (string, required) — "The secure key for the Power BI template app version" (`definitions["TemplateAppInstallDetails"].properties.packageKey.description`); `ownerTenantId` (uuid, required) — "The tenant ID of the Power BI template app owner" (`definitions["TemplateAppInstallDetails"].properties.ownerTenantId.description`); `config` (optional `TemplateAppConfigurationRequest`) — a dictionary of name-value configuration pairs.
`InstallTicket` fields: `ticket` (string) — "Install ticket"; `ticketId` (uuid) — "The unique ID of an install ticket. Audit logs can be used to correlate operations that use this ticket with the generate ticket operation." (`definitions["InstallTicket"].properties.ticketId.description`); `expiration` (date-time) — "The expiration date and time (UTC) of the ticket." (`definitions["InstallTicket"].properties.expiration.description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/template-apps/create-install-ticket

Interface: `POST https://api.powerbi.com/v1.0/myorg/CreateTemplateAppInstallTicket`.
Responses: 200 OK returns an `InstallTicket`.
Example request/response: a `POST` on `/v1.0/myorg/CreateTemplateAppInstallTicket` whose install details carry the required `appId` (uuid), `packageKey` (string) and `ownerTenantId` (uuid) plus an optional `config.configuration` object of name-value pairs returns 200 with an `InstallTicket` (`ticket`, `ticketId`, `expiration`); the page also documents sample error responses: `ServiceAppApplicationOwnershipValidationFailed` with status 401 and `ServiceAppInstallTicketInvalidConfiguration` with status 400.
