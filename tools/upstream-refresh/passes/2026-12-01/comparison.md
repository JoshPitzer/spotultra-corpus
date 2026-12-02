# Upstream comparison

## Inputs

As of 2026-12-01.

| source | compared against | date |
| --- | --- | --- |
| fabric-docs-table-apis | https://github.com/MicrosoftDocs/fabric-docs.git @ 3ae7afc73169ac57b874d5aee09217bb35a4f8fc | committed 2026-11-12T15:15:11Z |

Previous baseline: `tools/upstream-refresh/baseline/2026-11-14.json`.
The tool configuration cannot be checked against the previous baseline for fabric-docs-table-apis, which records no configuration digest: differences there may come from the tool, not from upstream.

## Summary

| plane | new | removed | retired | deprecated | changed | divergent | unresolved | unchanged |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| fabric | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| power-bi | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| onelake | 5 | 0 | 0 | 0 | 0 | 0 | 2 | 17 |
| microsoft-graph | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

## new (5)

| plane | key | operationId | notes | evidence |
| --- | --- | --- | --- | --- |
| onelake | GET /common/v1/{}/{}/schemas/dbo/tables/sales/additionalmetadata |  | published at previous baseline | https://github.com/MicrosoftDocs/fabric-docs/blob/3ae7afc73169ac57b874d5aee09217bb35a4f8fc/docs/onelake/table-apis/additional-table-metadata.md#L70 |
| onelake | GET /common/v1/{}/{}/schemas/dbo/tables/sales_shortcut/additionalmetadata |  | published at previous baseline | https://github.com/MicrosoftDocs/fabric-docs/blob/3ae7afc73169ac57b874d5aee09217bb35a4f8fc/docs/onelake/table-apis/additional-table-metadata.md#L258 |
| onelake | GET /{}/v1.0/workspaces/{}/items/{}/schemas/{}/tables/{}/readstream/{} |  | published at previous baseline | https://github.com/MicrosoftDocs/fabric-docs/blob/3ae7afc73169ac57b874d5aee09217bb35a4f8fc/docs/onelake/table-apis/read-table-data-rest-api.md#L55 |
| onelake | POST /common/v1/{}/{}/schemas/dbo/tables/sales/additionalmetadata |  | published at previous baseline | https://github.com/MicrosoftDocs/fabric-docs/blob/3ae7afc73169ac57b874d5aee09217bb35a4f8fc/docs/onelake/table-apis/additional-table-metadata.md#L108 |
| onelake | POST /{}/v1.0/workspaces/{}/items/{}/schemas/{}/tables/{}/read |  | published at previous baseline | https://github.com/MicrosoftDocs/fabric-docs/blob/3ae7afc73169ac57b874d5aee09217bb35a4f8fc/docs/onelake/table-apis/read-table-data-rest-api.md#L36 |

## removed (0)

None.

## retired (0)

None.

## deprecated (0)

None.

## changed (0)

None.

## divergent (0)

None.

## unresolved (2)

| operation | operationId | request | detail | evidence |
| --- | --- | --- | --- | --- |
| onelake/81 | OneLakeTable_GetAdditionalMetadata | GET /common/v1/{workspaceId}/{itemId}/schemas/{schemaName}/tables/{tableName}/additionalMetadata |  |  |
| onelake/82 | OneLakeTable_SetAdditionalMetadata | POST /common/v1/{workspaceId}/{itemId}/schemas/{schemaName}/tables/{tableName}/additionalMetadata |  |  |

## Duplicate upstream keys (0)

The first record is compared; the others share its key.

None.

## Replacement candidates

Candidates only; the decision is recorded in the pass record.

| operation | class | corpus candidates | upstream candidates |
| --- | --- | --- | --- |
| onelake/81 | unresolved |  |  |
| onelake/82 | unresolved |  |  |
