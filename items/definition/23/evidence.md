# Item definition 23: map

## Source

- [Map item definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/map-definition): the parts, the query file names and the members of `map.json`.
- [Map definition schema 2.1.0](https://developer.microsoft.com/json-schemas/fabric/item/map/definition/2.1.0/schema.json), the schema the article's example names: the value of `$schema`, and a check of names and required members.
- [Item reference schema](https://developer.microsoft.com/json-schemas/fabric/common/itemReference/1.0.0/schema.json), [connection reference schema](https://developer.microsoft.com/json-schemas/fabric/common/connectionReference/1.0.0/schema.json) and [variable reference schema](https://developer.microsoft.com/json-schemas/fabric/common/variableReference/1.0.0/schema.json), linked from the article: the content of `item` and `connection`.
- [Azure Maps styles](https://learn.microsoft.com/en-us/azure/azure-maps/supported-map-styles), linked from the article: the values of `style`.
- [Create layers from lakehouse data](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/map/add-lakehouse-layer) read in part, and [Create a map layer from ontology entities](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/map/add-ontology-layer): what a raster file must be for the test, and that ontology layers retire on March 31, 2027.
- [Create layers using Kusto data](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/map/create-layers-using-kusto-data): that a KQL layer takes its places from latitude and longitude columns or from one geometry column. [What is a tileset](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/map/about-tile-sets), [Create tilesets](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/map/create-tile-sets) and the [PMTiles version 3 specification](https://github.com/protomaps/PMTiles/blob/main/spec/v3/spec.md): what the PMTiles test files must be.

## Service behaviour

Tested on 2026-12-23 and 2026-12-24 (UTC) in a development tenant, with creates and updates of maps over a GeoJSON file in a lakehouse and a table in a KQL database. Each result is what Fabric answered, or what it returned when the definition was read back. No API renders a map, so an accepted map is not proof of a correct one. A map with thirteen layers, one for each question, was opened in the Fabric portal by a person on 2026-12-24 (UTC). Rows that say "drew" or "the portal" rest on their pictures of it, the last taken after more than five minutes.

Most refusals gave only the code `Unknown` and no reason. They are marked "no reason given" below. Each was the only change from a map that was accepted, except where stated.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| Most wrong names and values are accepted | The schema closes nearly every object and lists the values. Fabric dropped an unknown member at the root without an error, and stored an unknown member of a layer's `options`. It stored a layer source type outside the list and, in one map, a rendering type, a point layer type and a basemap style outside the lists and an opacity of 7. It accepted a zoom of 40 with a latitude of 95, and a `center` of one number |
| A `kusto` source needs its query file | Without the file the map was accepted and had no query. A file named without `layerSource-`, or with an id that no source has, was dropped without an error |
| `item` is a Lakehouse or KQL database | Fabric resolves the item. It accepted an ontology too: see the next rows and Decisions. It refused an item that does not exist, and an Eventhouse, with `InvalidPublicWorkloadPayload`, which says the item could not be resolved or its type is not supported |
| `datasourceId` and the `id` of a layer source are unique | A repeated one was refused with `InvalidPublicWorkloadPayload`, which names it. The map that repeated a `datasourceId` also repeated a layer source id; the error named the `datasourceId` |
| `required` members Fabric does not enforce | A map without `datasourceId`, or without the `id`, `name` or `type` of a layer source, or without the `id`, `name` or `sourceId` of a layer setting, was accepted, and those read back were stored without it. The entry keeps them required, as the source does: nothing can refer to a source without its id |
| `required` members of a filter | Fabric accepted filters without `id`, `field`, `locked`, `value`, `min`, `max`, `start` or `end`. It stored an id of zeros, `false` for `locked`, 0 for `min` and `max`, and the year 1 for `start` and `end`, so the filter is wrong. The ones without `max` and `start` were sent alone, the others as six filters in one map |
| `sourceId` and `datasourceId` match an entry | A value that matches nothing was accepted |
| The `id` of a layer setting is any text | The source asks for a GUID. Plain text was accepted and stored, and the layer drew |
| A `kusto` layer needs its columns | The source marks all three as optional, and a map without them was accepted. The portal then showed the layer with a mark that it has no features to draw. The same kind of query drew three points with `latitudeColumnName` and `longitudeColumnName`, and three with `geometryColumnName` alone, over a column of GeoJSON points |
| An ontology of the new experience cannot be a layer | The source for ontology layers does not say so. Fabric accepted a map over an ontology with a TMDL definition, and the portal then showed the layer with the error that an ontology with the new experience is not supported |
| `relativePath` with or without `Files/` | The source shows only paths that begin with `Files/`. A layer whose path left it out drew as well. The lakehouse had one file of that name, directly under `Files/`, and the stored path was still the one sent. The entry shows the source's form |
| `options.type` can be left out | A GeoJSON layer without it drew |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `map.json` is required | A create with only a query file, and an update with only a query file, were refused, no reason given. After the refused update the stored map was unchanged. A create with no definition at all gave an empty map |
| `$schema` is required, with this value | Leaving it out, and another version, were each refused, no reason given. A map with only `$schema` was accepted |
| Members of the entry | A map with the basemap, source, filter, tooltip, size and style expression members was stored as sent. |
| Source types | `pmtiles`, `cog`, `ontology`, `connection` and `unknown` were stored in one map, beside `geojson` and `kusto` |
| Exactly one of `item` and `connection` | Both, and neither, were refused, no reason given |
| `workspaceId` and `itemId` | Leaving out either was refused with `InvalidPublicWorkloadPayload` |
| Variable library reference | `$(/**/<library>/<variable>)` in `item` was accepted with a variable of type `ItemReference`, and stored as the reference. A variable that does not exist was refused with `VariableReferenceNotFound`, and text without the `$(...)` form with `VariableReferenceUnsupported` |
| Filters | One of each type was stored as sent. An id that is not a GUID, a type left out, a type outside the list and text as the value of a boolean filter were each refused, no reason given |
| Optional members | `datasourceId` and `relativePath` of a layer source, the column names and `options` were left out of one map and it was accepted |
| Color and size by value | A layer whose `bubbleOptions.color` is a style expression drew in the colors of its values, without the series members, and in sizes that follow the property |
| Filter and cluster | A number filter left out the one point outside its range. With `cluster`, five near points drew as one circle labelled 5 |
| File and ontology sources | A map with thirteen layers was stored as sent, over real GeoJSON, PMTiles and Cloud Optimized GeoTIFF files, three queries, and an ontology with a filled entity named by its lineage tag. Fabric does not check `ontologyEntityId`: a made-up one was accepted too |
| An update replaces everything | An update without layer settings, basemap, icons, source options and the query file removed all of them |

### Not tested

These need a map opened in the Fabric portal, since no API renders it:

- `sourceLayer` and `sourceLayerId` on raster layers. The schema prohibits `sourceLayer` for sources other than vector tiles, and the article's example sets both to `connection`.
- That tooltips, refresh, and text, boolean and datetime filters do what the source says.
- The range of `zoom` comes from the source. Fabric does not check it.

These need a PMTiles file and a Cloud Optimized GeoTIFF made by Fabric itself or by a standard tool. Microsoft documents making a PMTiles file only in the portal, with the map's **New tileset** wizard:

- Whether PMTiles and GeoTIFF layers draw, and whether a PMTiles layer needs `sourceLayer`, as the source says. Fabric stored such layers without complaint, but none was seen to draw. In two maps, PMTiles layers with and without `sourceLayer` never finished loading and gave no message. In the second, with the image's whole area in view, the GeoTIFF layer showed neither an image nor an error. All the files were made by hand. The PMTiles files passed a check against the format's specification, and the images met Microsoft's stated requirements, so neither the files nor the definition is shown to be at fault.

These need an existing connection to a map service:

- A working `connection` source, and a variable library reference to a connection. Fabric accepted a connection ID that does not exist.

## Decisions

- Ontology layers are left out, with `ontologyEntityId`. The portal refuses an ontology of the new experience, and Microsoft retires ontology layers of both experiences on March 31, 2027. An ontology of the old experience was not tried.
- The source types `pmtiles` and `cog` are left out, with `sourceLayer`, which only vector tiles need. No layer of either kind was seen to draw, so the entry cannot tell a client how to make one that works. The schema named in `$schema` has them.
- `.platform` is left out. The source says it is optional, and no create or update needed it.
- `definition.format` is not in the entry. No create or update needed it. On 2026-12-25 (UTC) `JSON` was refused with `InvalidDefinitionFormat`, on a create and on an update.
- Query files are listed and not described: the client writes the KQL.
- The entry holds the frame that ties data, sources and layers together, and the few style members that most maps ask for. Left out, because a map is accepted without them and the schema named in `$schema` lists them: map controls, background color, pitch, bearing, labels, language, view and style overrides; `iconSources`; custom cluster properties and server-side queries; `sourceLayerId`; zoom limits, popups, opacity, data labels and heatmap weight; the series, palette and gradient members; bubble size, stroke, fill opacity, icon and extrusion members.
- `bubbleOptions`, `markerOptions`, `lineOptions` and `polygonOptions` are named only in the note on `color`, for coloring by value.
- The deprecated members are left out: `theme`, `itemId`, the `connectionId` of a layer source, and data sources given by `itemType`.
- The values of `layerSources.type`, `options.type` and `pointLayerType` are in notes, not in `values`, since Fabric accepts others. The source's `unknown` type is left out: nothing is gained by sending it.
- `style` names four common styles. The full list is on the Azure Maps page. The schema does not list it.
- `satellite_road_labels` is the name in the map schema and in the heading of the Azure Maps page. The table on that page has `satellite_with_roads`. Fabric does not check it.
