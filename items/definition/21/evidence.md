# Item definition 21: kql-queryset

## Source

- [KQL Queryset definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/kql-queryset-definition): the parts, and the members of `RealTimeQueryset.json`.
- [KQL queryset integration](https://learn.microsoft.com/fabric/real-time-intelligence/git-kql-queryset): the `Fabric` type of data source, with `databaseItemId` and `databaseItemName` in place of `databaseName`.
- [Dependency binding in cross-workspace deployment](https://learn.microsoft.com/fabric/cicd/cross-workspace-dependency-binding): that a queryset finds its KQL database through `clusterUri` and the database name, and also holds `databaseItemId`.

## Service behaviour

Tested on 2026-12-23 and 2026-12-24 (UTC) in a development tenant, with creates and updates of KQL querysets that differed in one member, and queries on a KQL database made for the test. Each result is what Fabric answered or stored. On 2026-12-24 (UTC) two of the querysets, one for each `type`, were opened in the Fabric portal, and the tab in each was run.

Fabric checks very little of this file. A create that succeeds shows that the file was stored, not that the queryset works.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `type` is `Fabric` or `AzureDataExplorer` | The definition article names only `AzureDataExplorer`. Fabric accepted both and stored each as sent. It refused `KustoDatabase` and an invented value with `InvalidArtifactDefinitionFormat`; the invented value was refused on an update too. `fabric` in lower case was accepted and stored in lower case |
| `databaseItemId` and `databaseItemName` | Not in the definition article. A `Fabric` data source with them and without `databaseName` was accepted and stored as sent, alone and next to an `AzureDataExplorer` data source |
| Both types work in the portal for a KQL database | With `AzureDataExplorer` and `databaseName`, and with `Fabric`, `databaseItemId` and `databaseItemName`, the tab opened with its query, ran and returned the expected row. The Explorer showed the first with the icon of a cluster and the second with the icon of a Fabric database |
| `RealTimeQueryset.json` is required | The definition can be left out of a create, and the queryset then holds an empty object. The entry keeps the part required, since without it the queryset is empty. A definition with an empty `parts` list was refused with `InvalidInput`, on create and on update |
| Members marked as required | Fabric did not refuse a create without `queryset`, `version`, `dataSources` or `tabs`, or without any one member of a data source or a tab. Where the definition was read back (`queryset`, `version`, a data source's `type`, a tab's `id`), it was stored without the member and nothing was filled in |
| `id` is any unique text | The article shows GUIDs. Fabric accepted and stored plain words. It also accepted two tabs with the same `id` |
| `version` | Fabric accepted `1.0.0`, `2.0.0` and a word |
| An update replaces everything | The definition article says nothing about updates. An update with one new tab removed the stored tab. An update without `dataSources`, and one without `tabs`, removed the stored ones |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `RealTimeQueryset.json` alone is enough | Creates and updates without `.platform` succeeded |
| `clusterUri` is the database's `queryServiceUri` | A query on the KQL database reported that address as its own |
| `content` is a KQL query | Fabric stored the text as sent. The test query, with a real line break, ran on the KQL database, and the portal showed the line break as one |

### Also seen, not in the entry

Fabric gave no error for these, so a client gets no warning:

- a `dataSourceId` that names no data source;
- a database name or a `databaseItemId` that does not exist, and an ingestion address in `clusterUri`;
- a member the source does not name, which was stored;
- a part with another file name, which was stored as `RealTimeQueryset.json`;
- empty `dataSources` and `tabs`.

A part that is not JSON was refused with `InvalidArtifactDefinitionFormat`, and an unknown `definition.format` with `InvalidDefinitionFormat`. On 2026-12-25 (UTC) `JSON` was refused with `InvalidDefinitionFormat`, on a create and on an update.

### Not tested

- What the portal does with a `Fabric` data source that lacks `databaseItemId` or `databaseItemName`, with another `version`, or with an `id` that is not a GUID. Each needs the queryset opened in the portal.
- A data source in Azure Data Explorer itself. It needs a cluster outside Fabric.

## Decisions

- `Fabric` is given for a KQL database in Fabric. Both types work, but with `Fabric` the portal shows the source as a Fabric database and not as a cluster, and Microsoft's page on Git integration shows this form, with the item's ID and name. The definition article's only example is a cluster outside Fabric.
- The members marked as required are the ones the definition article requires, although Fabric does not enforce them: a file without them is stored with the gap. `databaseName`, `databaseItemId` and `databaseItemName` each belong to one `type`, so their notes say when they are required. That too rests on Microsoft's pages, not on a refusal.
- The definition article's example writes a line break as two backslashes and the letter n. The query service refused a query with a backslash and an n in place of the line break, so the example is not followed.
- `.platform` is left out. The source marks it as not required.
