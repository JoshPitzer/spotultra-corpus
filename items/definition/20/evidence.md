# Item definition 20: kql-database

## Source

- [KQL Database definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/kql-database-definition): the parts, their paths, and the members of `DatabaseProperties.json`.
- [Git integration](https://learn.microsoft.com/fabric/real-time-intelligence/git-eventhouse-kql-database): the two periods are the caching and retention policies of the database, and a list of commands for the script.
- [Data policies](https://learn.microsoft.com/fabric/real-time-intelligence/data-policies): the retention policy removes older data; limits and defaults in the portal.
- [Create KQL Database](https://learn.microsoft.com/en-us/rest/api/fabric/kqldatabase/items/create-kql-database): `creationPayload` makes a shortcut database, and cannot be sent together with a definition.
- [Deploy with Fabric APIs](https://learn.microsoft.com/fabric/real-time-intelligence/eventhouse-deploy-with-fabric-api): an example that writes the periods as `3d` and `30d`.

## Service behaviour

Tested on 2026-12-23, 2026-12-24 and 2026-12-25 (UTC) in a development tenant, with creates and updates of KQL databases under a new eventhouse. The results were read back with KQL management commands and with getDefinition. Every refusal below arrived as the error of the long-running operation, after the request itself was accepted.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when a source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `databaseType` is not in the entry | The source marks it as required. A create and an update without it succeeded, and Fabric stored `ReadWrite`. An invented value was refused with `InvalidDatabasePropertiesInImportRequest`. `Shortcut` was accepted without an error, and the result was an ordinary `ReadWrite` database |
| `DatabaseProperties.json` is required | The source does not say so outright. A create and an update with only `DatabaseSchema.kql` were refused with `MissingDatabasePropertiesInImportRequest` |
| The periods are ISO 8601 durations | The deployment page's `3d` and `30d` were refused with `InvalidDatabasePropertiesInImportRequest`, and so was the time span form `7.00:00:00`. Hours were accepted (`PT12H`, `PT36H`), and so were a month and a year, stored as 30 and 365 days. Weeks (`P1W`, `P2W`) were refused, although ISO 8601 has them |
| A period left out on an update is reset | A database with 7 days of caching and 90 days of retention went to 365,000 days for both. From 7 and 90 days again, an update with only the retention period reset the caching period to 365,000 days. An update with only the caching period reset the retention period |
| The parent eventhouse is in the same workspace | Not in the source. A create with an eventhouse of another workspace was refused with `EventHouseIsNotInTargetWorkspace`, and left no database |
| `parentEventhouseItemId` cannot be changed | An update naming another eventhouse of the workspace succeeded, and the database stayed where it was |

More on `DatabaseSchema.kql`:

- It takes only some commands. `.create table` was refused on a create and on an update, and `.drop table` on an update, with `ScriptContainsUnsupportedCommand`. The error names what a command may start with: `.create-merge table`, `.create-or-alter function`, `.create-or-alter materialized-view`, `.alter materialized-view`, `.alter table … policy` (update, retention, caching, streamingingestion, ingestionbatching or encoding), `.alter column … policy encoding type`, and `.create table … ingestion … mapping` or `.create-or-alter table … ingestion … mapping`. This is more than the Git integration page lists.
- An update does not remove what the new script leaves out. Tables with rows, a function, a materialized view, a mapping and table policies all stayed, and the rows with them. The same tables stayed when the part itself was left out.
- `.alter table … policy encoding` takes the policy as JSON. That was applied to the table. The `type='…'` form, which the column command takes, failed with `ScriptExecutionFailed` as a syntax error.
- `.create-merge table` with a column missing kept the column and its data, and added the new one.

Other results that a later reader may need:

- With neither period sent on a create, both were 365,000 days, not the 3,650 days the data policies page gives for the portal. 400,000 days was accepted, above that page's maximum of 36,500.
- A caching period longer than the retention period was accepted, although the data policies page says it must not be.
- A retention of `P0D` failed with `UnknownError`. When both periods were `P0D`, the update failed and yet the caching period had been set to 0.
- A failed update is not undone. With an invalid second command, the table of the first command was created and the third command did not run. With an unsupported command, no command ran, but the periods of that request had been applied.
- A create that failed left no item, seen for a script with an unsupported command and for properties that were refused.

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `parentEventhouseItemId` is required | Left out, a create and an update were refused with `MissingParentEventHouseArtifactId`. An ID that does not exist was refused on a create with `ParentEventhouseItemWasNotFound` |
| The periods can be left out | A create with only the parent worked, and a table could be created in the database |
| `oneLakeCachingPeriod` and `oneLakeStandardStoragePeriod` | `P7D` and `P90D` became the caching policy and the retention policy of the database |
| `DatabaseSchema.kql` can be left out, and is run | Without it the database was empty. With it, two tables, a function, a materialized view and an ingestion mapping were there after the create, and rows could be added. Commands over several lines, with an empty line inside a function, worked. The other allowed commands ran on an update and their effect was read back, except `.alter materialized-view`, sent with an unchanged query and only seen to be accepted |

### Not tested

- That rows older than the retention period are deleted. The deletion runs in the background at a time the service chooses, and the tests did not wait for it. The entry has it from the data policies page.

## Decisions

- `.platform` is left out. The source says it is optional, and no create or update needed it.
- `databaseType` is left out, since only one value has an effect and Fabric fills it in. A shortcut database is made with the create operation's `creationPayload`, not with a definition.
- `DatabaseSchema.kql` is listed and not described: it is a KQL script the client writes. Its note leaves out two allowed commands, `.alter materialized-view` and `.create table … ingestion … mapping`: the `.create-or-alter` forms do the same work.
- That a retention of zero is refused is left out of the entry: no client needs it for a correct request.
- `format` is left out. The source names `JSON`, but its example sends none, and every create and update here worked without it. On 2026-12-25 (UTC) `JSON` was refused with `InvalidDefinitionFormat`, on a create and on an update.
