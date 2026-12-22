# Search labels

Each Fabric, Power BI and OneLake operation is labelled with seven search dimensions that say what it does: `action`, `resource`, `part`, `parent`, `scope`, `selection` and `access`. Labels are written by isolated labelling agents, several per operation. `index-dimensions.json` collects every value they gave, with resource synonyms added, and is the only label file Spotultra MCP reads.

Locations, all derived (never edited by hand):

| File | Location |
| --- | --- |
| Label | `{plane}/{id}/dimensions/{nn}.json`, numbered from `01` |
| Index | `{plane}/{id}/index-dimensions.json` |
| Resource synonyms | `synonyms/{plane}/resources.json`, an input to the index |

The labelling tools live outside this repository. `tools/check-corpus` (check `file-set`, `operation.search_labels` in its `config.json`) allows a `dimensions/` folder that holds only numbered label files, and the index file, in an operation folder. Microsoft Graph and Kusto operations have no labels.

## Label

| Key | Type | Meaning |
| --- | --- | --- |
| `plane` | string | Directory spelling of the plane. |
| `id` | string | The operation's id. |
| `confidence` | integer | 0 to 10, as the labeller rated it. |
| `values` | object | Exactly the seven dimensions. Each value is a lowercase phrase of at most four words, or `null` where the dimension may be empty (`parent`, `selection`). |
| `problems` | array | `{ dimension, reason }` for each dimension the labeller could not answer with one clear value; the reason is at most 25 words. |
| `written_at` | string | UTC time the label was saved. |
| `count` | integer, optional | How many labels gave these `values`, after duplicates were merged. Absent means 1. |

## Index

| Key | Type | Meaning |
| --- | --- | --- |
| `plane`, `id` | string | As in a label. |
| `dimensions` | object | For each of the seven dimensions, `{ values, null }`: every distinct phrase the labels gave, once each, and whether any label gave `null`. For `resource`, each phrase is followed by the other names of its synonym group. |
| `built_at` | string | UTC time the index was built. |

Counts, confidence and problems play no part in the index or in search.

## Resource synonyms

`synonyms/{plane}/resources.json` is an array of `{ resource, synonyms, why }`: a resource phrase, the other names people use for it (possibly none), and the reason for the grouping. A name appears in only one entry. The folder is not installed by Spotultra MCP: its effect reaches users through the index.

## What the MCP does with it

Spotultra MCP reads `index-dimensions.json` from each operation folder when the server starts (`packages/server-core/config/catalog/search.json`, `dimensions.index_file`) and scores a query's dimensions against it with per-dimension weights. An operation without an index is searched without dimensions. The label files are installed with the plane folders but not read.
