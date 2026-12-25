# Item definition 19: kql-dashboard

## Source

- [KQL Dashboard definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/kql-dashboard-definition): the format, the part, and an example of an empty dashboard in schema version 52.
- Microsoft's public JSON schema of the file, version 52: [dashboard.json](https://dataexplorer.azure.com/static/d/schema/52/dashboard.json), with [query.json](https://dataexplorer.azure.com/static/d/schema/52/query.json), [baseQuery.json](https://dataexplorer.azure.com/static/d/schema/52/baseQuery.json), [parameter.json](https://dataexplorer.azure.com/static/d/schema/52/parameter.json) and [tile.json](https://dataexplorer.azure.com/static/d/schema/52/tile.json). It gave the required members, the types, the allowed values and the conditions between members. [Create a Real-Time Dashboard](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/dashboard-real-time-create) names the same address for version 20.
- The [version 93 schema](https://dataexplorer.azure.com/static/d/schema/93/dashboard.json), the highest found: later versions have other required members.
- [Real-time dashboard - Git integration](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/git-real-time-dashboard): the rules for ids and query references, checked when a dashboard is loaded.
- Dashboards Microsoft publishes in [fabric-toolbox](https://github.com/microsoft/fabric-toolbox/tree/main/monitoring), [fabric-samples](https://github.com/microsoft/fabric-samples/tree/main/docs-samples/real-time-intelligence/digital-twin-builder/bus-scenario), [fabric-cicd](https://github.com/microsoft/fabric-cicd/tree/main/sample/workspace/NewRTDashboard_1.KQLDashboard) and [finops-toolkit](https://github.com/microsoft/finops-toolkit/blob/main/src/templates/finops-hub/dashboard.json): the names of `visualType`, the width of the grid, and IDs in a `kusto-trident` data source. They are in schema versions 60 to 75.

## Service behaviour

Tested on 2026-12-23 and 2026-12-24 (UTC) in a development tenant, with creates and updates of dashboards read back with getDefinition, and an eventhouse with a small table as the data source. **Fabric's API does not check the content, and no API loads or renders a dashboard.** An accepted request therefore proves only what Fabric stored. The portal checks the content when a user opens the dashboard, and shows the errors it finds. One dashboard was opened there on 2026-12-24 (UTC), as first sent and after each of two corrections. Corrected, it had four pages, 17 tiles and 13 parameters.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| The part is `required` | A create without a definition succeeded and stored an empty object, which has no page, tile or data source. An empty list of parts was refused with `InvalidInput`, on create and on update |
| `required`, `values` and the conditions in the notes | Fabric does not enforce them. It accepted and stored `{}`, and one file that broke them throughout: an unknown `schema_version`, `kind`, `scopeId`, `selectionType` and refresh interval, ids that are not UUIDs or are repeated, references to nothing, a query used by two tiles, required members left out and an unknown member. The same file was accepted as an update. The entry keeps the rules because the sources say the dashboard fails to load without them |
| The content is a JSON object | Text that is not JSON was refused with `InvalidArtifactDefinitionFormat` on create and on update, and a root array on create |
| Only the one part is sent | Fabric did not check its path: a file sent as `dashboard.json` was stored as `RealTimeDashboard.json`, on create and on update. With an unknown part before the right one, Fabric stored the content of the unknown part and dropped the dashboard. With the unknown part after it, or `.platform` before it, the dashboard was stored |
| The `value` of a `decimal` parameter is text | The schema allows a number for every `kind`, and the API stored one. The portal refused to load the dashboard: it reported `/parameters/6/defaultValue/value` and `/parameters/6/dataSource/values/0/value`, each with the message that the value must be a stringified decimal |
| A `multistat` with `{}` as `visualOptions` needs 12 by 6 | Not in the source. At 8 by 6 the portal showed an error in the tile, which gave 12 by 6 as the minimum. The rest of the dashboard was not affected. At 12 by 6 it drew all three values, in a default layout of 4 columns by 2 rows |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| The file as a whole | A dashboard written only from the entry, with one tile, a time range and a parameter filled by a query, validated against the version 52 schema offline. Sent as an update, it was stored unchanged. So was a larger one, sent as a create, with every parameter `kind`, `selectionType` and `visualType` the entry names |
| `database` | In a Fabric eventhouse the database's own name is the KQL database ID, and its display name is an alias. A query through either name reached the table |
| Tile and parameter queries | They returned the expected rows when run as KQL, with the variables given values by `let` |
| An update replaces everything | Members left out of an update were gone from the stored file. New ids for a page, tile and query were stored as sent |
| The dashboard opens | The corrected one loaded in the portal without an error, with `schema_version` 52. Its pages, tiles and titles were there |
| `visualType` and `visualOptions` | With `{}` as `visualOptions`, `line`, `timechart`, `area`, `stackedarea`, `column`, `stackedcolumn`, `bar`, `stackedbar`, `pie`, `card`, `table` and `map` drew the expected data. All were 8 by 6, which was enough for each of them |
| `value` of each `kind` | As defaults, a number for `int` and `real`, text for `long`, `decimal` and `datetime`, and `true` for `bool` all reached the query with the right value. Whether a number for `long` would reach it was not seen |
| Parameters in queries | Each stood at the top with its default. A tile that used a `string` parameter filled by a query showed only the chosen region. A time range (`dynamic`) and a fixed one gave their variables the right dates. A parameter limited to some pages appeared only on those |
| `kusto-trident` data source | The tiles read the KQL database through it, with the database ID, the workspace ID and the query service URI |

### Not tested

Each needs a dashboard opened in the Fabric portal by a signed-in user, since no API does it:

- The minimum size of a `multistat` with another slot layout (`multiStat__slot`). It is probably 3 by 3 units for each slot: that fits the default layout, and none of the 18 in Microsoft's dashboards has less. No page or schema states a minimum by visual, beyond the width of 2 and height of 1 for any tile.
- Each rule Fabric's API does not enforce, one at a time, and the message the portal gives. Only the `decimal` one was seen.
- A `scalar` or `array` choice changed by the user, and a `freetext` value typed in. Only defaults were seen.
- That the grid has 24 columns. Most pages in Microsoft's dashboards end at exactly 24 and none goes past it.
- What new ids on an update do to pinned tiles and shared links. The Git page says they are lost on an update from Git.

## Decisions

- The dashboard is an open-ended design. The entry holds what a dashboard on a Fabric KQL database with tiles and parameters needs, and the rules that tie its pieces together.
- `schema_version` is fixed at 52, since the other rules are those of that version. Its `on_update` comes from the Git page, which says not to change the version of an existing file.
- `kind` in `dataSources`, `queries.dataSource`, `queryRef`, the parameter's `dataSource`, `defaultValue` and `showOnPages` has a note and not `values`, because the schema allows more than the entry describes and a stored dashboard may hold it.
- `queries.dataSource` and `parameters.showOnPages` are `required`, though the schema leaves them optional. A query without a data source has nothing to run on, and what a parameter without `showOnPages` does is not stated. Every Microsoft dashboard read has both.
- Left out, because the schema does not need them for such a dashboard:
  - `autoRefresh`;
  - the members of base queries, and `queryRef` to one;
  - text tiles (`markdownCard` with `markdownText`, and no `queryRef`);
  - other data sources (`manual-kusto`, `log-analytics`, `app-insights`), and a parameter that switches the data source;
  - fixed time ranges, and the defaults `values`, `no-selection` and `query-result`;
  - `showOnPages` for selected pages, and the display text of a parameter's choices;
  - the settings of each visual, and the top-level `$schema`, `id` and `eTag`.
- `.platform` is left out. No create or update needed it.
- `definition.format` is not in the entry. No create or update needed it. On 2026-12-25 (UTC) `JSON` was refused with `InvalidDefinitionFormat`, on a create and on an update.
