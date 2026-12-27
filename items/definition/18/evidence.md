# Item definition 18: graph-query-set

## Source

- [Graph QuerySet definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/graph-queryset-definition): the members of the query set, their types, the allowed values and which top-level members are required.
- [JSON schema of the query set, 1.0.0](https://developer.microsoft.com/json-schemas/fabric/item/graphQuerySet/definition/1.0.0/schema.json): a filter's `operator` and its values, and which members of a query, a node, an edge, a node's `format` and a filter are required.
- [Graph Model definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/graph-model-definition): that a node type and an edge type each have an `alias`, separate from their labels.
- [Create Graph Query Set](https://learn.microsoft.com/en-us/rest/api/fabric/graphqueryset/items/create-graph-query-set): the part's path, in an example, and the format.
- [Update Graph Query Set Definition](https://learn.microsoft.com/en-us/rest/api/fabric/graphqueryset/items/update-graph-query-set-definition): the same path, and that an update overrides the definition.
- [Get Graph Query Set Definition](https://learn.microsoft.com/en-us/rest/api/fabric/graphqueryset/items/get-graph-query-set-definition): the same path, in an example response.

The `ArtifactContents` wrapper is in none of these sources. It comes from what Fabric returned in the tests below.

## Service behaviour

Tested from 2026-12-23 to 2026-12-25 (UTC) in a development tenant, with creates and updates of graph query sets on a small graph model. Each result is what Fabric answered or stored; what it stored was read back. Query sets were also opened in the Fabric portal on 2026-12-24 and 2026-12-25, and the queries of those that opened were run there.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| The query set is JSON text in `ArtifactContents[].Value` | The source puts its members at the top of the file. Fabric reported success for that file and stored an empty query set, with and without `definition.format` set to `json`. On an update it reported success and changed nothing. The same content inside the wrapper was stored and linked to the graph |
| `ContentType` is required and is 1 | Without it, or with 2, the create succeeded and an empty query set was stored |
| `ArtifactContents` and `Value` are required | Without either, the create succeeded and an empty query set was stored |
| `Value` is text | An object was refused with `NotFound`, on create and on update. Text that is not JSON was refused with `InvalidContent` |
| The other members of the wrapper are not in the entry | Fabric returns `dependencies`, `indirectDependencies`, `ConfigurationCategories` and `ContentId` as well. A create without them stored the same content, and Fabric filled in the dependency on the graph itself |
| The path `graphQuerySet.json` | Fabric returns the part as `exportedDefinition.json`. It accepted the wrapped file under either path, and under an unrelated one |
| `graphInstanceObjectId` is required | Without it, or with a value that is not a GUID, the create succeeded and the query set was linked to no graph. The ID of a graph that does not exist was refused with `EntityNotFound` |
| `graphInstanceFolderObjectId` is the ID of the workspace | The source calls it the ID of the folder. For a graph inside a folder, a query set with the folder's ID opened in the portal with the message that its graph model could not be loaded, and one with the workspace's ID opened and ran. For a graph in no folder, the workspace's ID worked too. The API does not check the member: it stored a folder's ID and a random GUID as sent, and an all-zero ID in the dependency when the member was left out or was not a GUID |
| A filter has an `operator` | The article's table of a filter has no operator. The portal page of a query set whose filters followed that table failed to load with a script error, on a missing value it turns to upper case. The JSON schema requires `operator` and gives its values. With it, the filters were shown in the diagram and the queries returned the expected rows: `=` and `starts with` on a text property, `>` on a number property, two filters on one node, which must both hold, and `>=` on a number property of an edge |
| `value` is text for a number property too | `>` and `>=` with a number written as text compared as expected |
| A filter's `sourceNodeAlias` is not in the entry | The article lists it; the JSON schema does not. Filters without it worked, on a node and on an edge |
| `posX` and `posY` can be left out | The JSON schema requires them. A diagram of one node without them opened after a full reload and ran |
| `format` with `color` is required on a node | The JSON schema requires `color` inside `format`, and not `format` itself. The portal page of a query set whose node had no `format` failed to load after a full reload, with a script error on the missing `color` |
| The entry is enough | On 2026-12-25 a diagram written from the entry alone, one node with only `alias` and `format` with `color`, and one edge with a filter, opened after a full reload and returned the expected edge |
| `displayPropertyKey` is not in the entry | The sources call it the property to display on the result. It was stored as sent, with the name of a text property, and had no visible effect: the result drew no label at first, and with node labels switched on it showed another property. The graph model set no display property |
| `id` is unique | The sources say so and Fabric does not check it. Of two queries with one `id` the portal listed only the second, although both were still stored |
| `queries` is an array | An object was refused with `GraphQuerySetPayloadEmpty`. An empty array was accepted. Left out, the create succeeded with no queries |
| The content of `queries` is not checked | One create held queries with every member left out, an unknown `queryMode`, an unknown `shape`, a colour name, two queries with the same `id`, invalid GQL, labels in place of aliases, a filter on an unknown property with a number as its value, and `posX` as text. Fabric accepted it and stored the text unchanged |
| `nodes` and `edges` are required, `[]` when empty | The source does not mark them. Fabric stores a query without them, but the portal page of the query set then fails to load with a script error. It failed for a `GQLCode` query without both, alone and beside other queries, and for a `VisualDiagram` query without `edges`. Each of the two queries tried alone opened once it had both lists. Leaving out `nodes` alone was not tried. A diagram of one node with `edges` as `[]` opened and ran |
| `filters` and, with `VisualDiagram`, `gqlQueryText` can be left out | The query opened and ran, with the same picture as with them |
| A broken query set affects the next one opened | After one that failed to load, a sound one failed with the same error until the browser page was reloaded. Reload before judging a query set in the portal |
| A refused update can still replace the content | One that named a graph that does not exist was refused with `DeletionDuringUpdate`, and the new content was stored all the same |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `GQLCode` with `gqlQueryText`, and `VisualDiagram` with `nodes` and `edges` | Stored unchanged. In the portal, `GQLCode` opened as a code editor and returned the expected rows and columns. `VisualDiagram` opened as a query builder with the node and its edge, and drew the expected nodes and edges when run |
| `alias`, `sourceNodeAlias` and `destinationNodeAlias` of a node or edge | The aliases of the graph model opened and ran in the portal, where they differed from the labels. A label in their place was only stored, not opened |
| `definition.format` `json` | Accepted on create and on update. On the update the content was read back unchanged. Creates and updates without a format worked too |
| An update replaces everything | An update without `queries` removed them. One without `graphInstanceObjectId` removed the link to the graph |

### Not tested

The API cannot open or run a query set, so these need the Fabric portal. The entry follows the JSON schema and the article:

- The operators `ends with`, `contains`, `>=` on a node, `<` and `<=`.
- Several nodes without `posX` and `posY`. Without them one node was drawn in the top left corner.
- `square`, and a `color` other than the blue that was sent, which was drawn.

## Decisions

- `.platform` is left out. No create or update needed it.
- The part keeps the path the operation pages give, since Fabric accepts it.
- `graphInstanceObjectId`, `graphInstanceFolderObjectId` and `queries` are marked required, as in the source, although Fabric accepts a file without them: without the first the query set is linked to no graph, without the second the link names no workspace, and without `queries` it is empty.
- `queryMode`, `shape` and `operator` keep the sources' closed lists, although Fabric does not check them.
- `displayPropertyKey` is left out of nodes and edges: the entry would promise a label that the portal did not show. What sets the label is not known.
- The members the JSON schema requires are marked required, except `posX` and `posY`. `nodes`, `edges` and `format`, which it does not require, are marked from the test.
- The schema's spelling `GqlQueryText` is not used: `gqlQueryText` ran in the portal.
- The GQL text is written by the client and is not described.
