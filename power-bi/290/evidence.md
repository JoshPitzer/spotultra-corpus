---
plane: PowerBI
spotultra_id: "290"
operation_id: api.powerbi.com.power-bi.datasets.executedaxqueriesingroup
capability: semantic-models/dataset-queries/execute-dax-queries-in-group
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/executeDaxQueries
host: api.powerbi.com
is_write: false
document: evidence
---
# PowerBI 290 — api.powerbi.com.power-bi.datasets.executedaxqueriesingroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-queries.json` — the operation located by `"x-spotultra-spotultra-id": "290"` on the PowerBI plane.

## Power BI Learn authority

`https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/execute-dax-queries-in-group`,
retrieved 2026-08-28T23:50:18Z, SHA-256
`182152ed786fe7270756745bae38430965a9ef8c07d856e675f1b062a374292f`.

`executeQueries` (already-captured power-bi/104 and power-bi/177) is a different operation and
contributes no request or response schema to this one: this operation is the Arrow-streaming
counterpart, returning `application/vnd.apache.arrow.stream` rather than a JSON result set.

## Application-owned decisions

The request/response shape, media type, effect, and execution identity are taken from the
Microsoft Learn page named above, not derived from the Fabric specification. The 200 response's `private_artifact_output` declaration (`maximum_bytes:
1073741824`, `allowed_media_types: ["application/vnd.apache.arrow.stream"]`, `logical_filename:
"dax-query.arrow"`) follows the corpus's private binary output grammar; the one-GiB value is an application ceiling, not a
claim about a Microsoft service maximum.

## Source truth versus application policy

The method, path, operation ID, parameters, request body, and response shape above are taken
from Microsoft's published reference page named above. The plane/id allocation, the derived
`x-spotultra-operation` slug, the execution-identity classification, and any decision listed
above are application-owned and recorded here rather than left implicit.
