# Upstream refresh findings, 2026-11-13

The first comparison of the corpus (1,090 operations, last authored late August 2026) against Microsoft's current published API surface, for Fabric, Power BI and OneLake. The process and the tool are described in `docs/upstream-refresh.md`. This pass's record is in `tools/upstream-refresh/passes/2026-11-13/`: `comparison.json` and `comparison.md` are the tool output, and `decisions.json` holds the judged replacements. The baselines are in `tools/upstream-refresh/baseline/`. No corpus file was changed.

## What was compared

| plane | upstream (current) | snapshot it was dated against |
| --- | --- | --- |
| Fabric | `microsoft/fabric-rest-api-specs` @ `3f8600f9cbe3105b91015db31a6cd96915eeebd4` (committed 2026-11-10) | same repository @ `6bc50a0b1502fce598bb0257fc077be07c7e2279` (2026-08-25), reconstructed: the corpus source specs match it operation for operation |
| Power BI | Learn REST reference `learn.microsoft.com/en-us/rest/api/power-bi`, 312 pages (289 operations) retrieved 2026-11-14 UTC, page digest `ed297a02…` | none (Learn has no history); each page's `updated_at` against the operation's `last_updated` |
| OneLake, Storage | `Azure/azure-rest-api-specs` @ `f7bbc2373296a6bcf156584abb02c1aa42bcf813` (2026-11-13), service version `2026-06-06` | @ `df78633c3e09ab1455f524ed5917268668bc60fb`, the commit the OneLake evidence cards name |
| OneLake, tables | `MicrosoftDocs/fabric-docs` @ `3ae7afc73169ac57b874d5aee09217bb35a4f8fc` (2026-11-12), `docs/onelake/table-apis/*.md` | @ `117562257ca0b91d0b8002314ea1e0288c9b85b9`, the commit the OneLake evidence cards name |

Every location below is relative to the source on that row, at the current commit or retrieval date. Locations of removed operations are at the snapshot commit.

The snapshot reconstruction was checked. At `6bc50a0b`, 728 of the 729 Fabric operations match upstream, and no upstream operation is missing from the corpus. 25 operations differed from it already at that point; those are corpus authoring choices, and they appear below as divergent. The 729th, fabric/674, was never published.

## Counts

| plane | new | removed | deprecated | changed | divergent | unresolved | unchanged | corpus total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Fabric | 120 | 13 | 8 | 184 | 19 | 1 | 504 | 729 |
| Power BI | 0 | 0 | 4 | 0 | 7 | 1 | 278 | 290 |
| OneLake | 55 | 0 | 0 | 0 | 53 | 0 | 18 | 71 |

"new" counts upstream operations; every other column counts corpus operations. `changed` means Microsoft changed the operation after the snapshot. `divergent` means the corpus already differed from upstream at the snapshot. Both differ from the corpus contract.

## Main findings

**Retired operations: 13 removed, 12 deprecated. Every one has a mapping in `decisions.json`.**

- **Fabric, 4 preview Domains variants removed** (fabric/60, 61, 64, 65, the `?preview=true` variants). The released operations at the same method and path replace them: fabric/58, 59, 62, 63. Upstream has also dropped the `preview` switch from those released operations, so they are now `changed` (the required `preview=false` query is gone).
- **Fabric, 9 beta operations removed** (fabric/165, 166, 345, 346, 453, 454, 455, 659, 660). **No corpus operation replaces them.** Their released successors at the same method and path are published upstream, but they are among the 120 new operations and not yet in the corpus. A retirement stub can only point to them once they are added. `decisions.json` names each successor.
- **Fabric, 8 Environment beta operations deprecated, but not yet retired** (fabric/251, 253, 255, 256, 263, 265, 268, 269). This is the "August 31, 2026" lead. Microsoft has moved the date: every such statement now reads **March 31, 2027**, and no operation in the current specs still names August 31, 2026. Their released twins are in the corpus: 250, 252, 260, 261, 262, 264, 266 and 267. For 255 and 256 the released versions take the library name in the path.
- **Power BI, 4 deprecated operations, no date stated** (power-bi/97, 98, 168, 169). These were already marked deprecated in the snapshot. Learn names their replacements: 97 → 101, 168 → 174, 98 → 100 and 99, 169 → 172 and 171. Learn says 98 and 169 are "no longer supported".
- **OneLake: nothing removed or deprecated.**

**New operations: 175.**

- **Fabric, 120.** All were published after the snapshot; none is an older omission. They include new item types (Shares, Share Subscriptions, Policy Sets with beta Policy Rules, Monitoring items, Custom Stream Connectors, Deployment Plans), Copy job background jobs, admin Connections, capacity Surge Protection and Overage Configuration, Data Agent topics and beta feedback, Dataflow Gen1 upgrade, Environment pool activations, Warehouse definitions, `Items_UpdateLogicalId` and OneLake settings, plus the 9 released successors named above.
- **OneLake, 55, all needing judgement.**
  - 12 are table endpoints that appeared in the docs after the snapshot: the Iceberg write and credential routes (create, commit and drop table, load credentials, `HEAD` on namespace and table), the endpoint discovery API (`/api/v2/{workspaceId}/{itemId}/endpoints`), the preview table read API (`read`, `readStream`) and additional table metadata (`GET`/`POST`; the docs show these with example table names, so they are two operations, not three).
  - 43 are Storage operations the corpus never admitted. 41 of them were already published at the snapshot: 39 in the pinned version `2026-06-06`, and 2 Apache Arrow list operations that exist only in `2027-03-07`. Whether OneLake supports them is decided by `onelake-api-parity.md`, which excludes container and account writes. Some overlap corpus operations that model the same call another way (`Path_AppendData` and `Path_FlushData` against the `Path_Update` splits onelake/49 to 51).
  - Blob_GetLayout and Container_CreateSession are new since the snapshot and exist only in Storage service version `2027-03-07`. The newer stable versions `2026-10-06`, `2026-12-06` and `2027-03-07` are all available. Whether OneLake accepts them is not established.

**Changed operations: 184, all Fabric.**

- 136 only gained the optional `logicalId` response member on their item records (item create and get across every item type).
- 14 left preview: fabric/2, 4, 5, 6, 45, 99, 108, 347, 376, 416 to 419, and 730.
- 2 released operations gained an optional `beta` query parameter and a beta notice: fabric/32 DeployStageContent and fabric/317 Git UpdateFromGit.
- 4 Domains operations dropped the required `preview` query.
- Request bodies changed:
  - `definition` is no longer required on CreateReport (568), CreateSemanticModel (581) and CreateOrgAppAudience (542). The first two also gained `creationPayload`.
  - `options` was added on CreateItem (344), UpdateItemDefinition (383) and UpdateSemanticModelDefinition (587).
  - `predicateExpression` was added on the SQL audit settings (629, 630, 661, 662).
  - Other optional members were added: Git Connect `connectionSettings`, CommitToGit `itemsWithFileSelection`, CreatePaginatedReport `folderId` and CreateWarehouse `definition`.
- The 200 responses of fabric/291 and 298, the Eventstream source and destination connections, lost `accessKeys`, `eventHubName`, `fullyQualifiedNamespace` and `consumerGroupName` at the top level and gained `type`. This looks like a move to a discriminated type and needs reading before the contracts are changed.
- Across 715 Fabric operations the error responses changed: 711 of them because the shared 429 error body gained `parameters`. These are recorded per operation, not counted as changed.

**Divergent: 79.** In all of these, upstream has not changed and the corpus already differed when it was written.

- OneLake, 53: OneLake's own path parameters (`workspaceGUID`, `itemGUID`, `itemRelativePath`) in place of Storage's container and blob. The corpus also leaves out the headers and values that the parity doc says OneLake ignores or rejects (encryption key and scope, access tier, ACL owner and permissions).
- Power BI, 7: required marks on request bodies, Learn's `value` wrapper on power-bi/15, and a preview mark on 159 that Learn does not carry. Every one of these Learn pages predates the operation's `last_updated`.
- Fabric, 19, listed below.

## What could not be determined

- **Whether anything is still served.** Published is taken as served; no live call was made. That includes the deprecated Power BI operations that Learn calls "no longer supported", and Fabric operations whose deprecation date has passed (none on this pass).
- **power-bi/288** (`GET /v2.0/myorg/me/gatewayClusterDatasources`) never had a Learn page or a published schema, and still has none, so the tool cannot track it. Only a live call can settle it.
- **fabric/674** (`GET …/dataBuildToolJobs/{id}/jobs/execute/instances/{jobInstanceId}`) is not retired. It is the polling route that the published run-on-demand example returns, and it has never been a published operation. fabric/368 is the generic published route for a job instance.
- **Power BI before today.** Learn has no history. Power BI changes are dated by each page's `updated_at` against the operation's `last_updated`, so a change between the snapshot and a later page edit that was then reverted would not be seen.
- **OneLake applicability** of the 43 Storage operations and of the newer service versions, and the exact shape of the 12 table endpoints, which the docs give in prose.
- **Changes below the top level** of request bodies and responses, type and enum changes, and property-level deprecations. For example, the Fabric environment definitions say the dictionary form of Spark `properties` "will be deprecated on January 31, 2026"; no operation carries that notice.
- **Fabric's Learn pages** were not cross-checked against the specs; they are generated from them.

## Limits of the method

- Matching uses method and path, with placeholders blanked, plus the beta or preview switch; OneLake Storage matches on the operation id. A renamed path parameter therefore shows up as an input difference, and an operation moved to a new path shows as one removed and one new, linked only through the replacement candidates.
- The signature covers inputs (name, location, required), top-level body members, response statuses with their top-level members, long-running and preview. The replacement candidates are heuristics; every mapping above was checked by hand against the contracts and the deprecation notices.
- The Learn Markdown and the OneLake docs are parsed from their layout. A layout change can produce false differences. Running the tests and reading any odd differences catches that.

## Full lists

Locations are relative to each source's current commit, or to its snapshot commit for removed operations. Learn locations give the page and its `updated_at`.

### Removed

| operation | operationId | last published at | replaced by | basis |
| --- | --- | --- | --- | --- |
| fabric/60 | Domains_Get_Domain_(preview) | `admin/swagger.json` paths["/domains/{domainId}?preview=true"].get | fabric/58 | The ?preview=true variant is no longer published; the released operation at the same method and path is published without the preview switch (fabric/58 matched by released route). The preview notice in the snapshot named March 31, 2026 as the switch date. |
| fabric/61 | Domains_Update_Domain_(preview) | `admin/swagger.json` paths["/domains/{domainId}?preview=true"].patch | fabric/59 | The ?preview=true variant is no longer published; the released operation at the same method and path is published without the preview switch (fabric/59 matched by released route). The preview notice in the snapshot named March 31, 2026 as the switch date. |
| fabric/64 | Domains_List_Domains_(preview) | `admin/swagger.json` paths["/domains?preview=true"].get | fabric/62 | The ?preview=true variant is no longer published; the released operation at the same method and path is published without the preview switch (fabric/62 matched by released route). The preview notice in the snapshot named March 31, 2026 as the switch date. |
| fabric/65 | Domains_Create_Domain_(preview) | `admin/swagger.json` paths["/domains?preview=true"].post | fabric/63 | The ?preview=true variant is no longer published; the released operation at the same method and path is published without the preview switch (fabric/63 matched by released route). The preview notice in the snapshot named March 31, 2026 as the switch date. |
| fabric/165 | Discovery_List_Scopes_(beta) | `mirroredCatalog/swagger.json` paths["/workspaces/{workspaceId}/catalogmirroring/scopes?beta=true"].get | none in the corpus; successor `Discovery_ListScopes /v1/workspaces/{}/catalogmirroring/scopes` is new upstream | No corpus operation replaces it: the beta variant is no longer published and its released successor at the same method and path is published upstream but is not yet in the corpus. A stub can point to the successor only after the successor is added. |
| fabric/166 | Discovery_List_Tables_(beta) | `mirroredCatalog/swagger.json` paths["/workspaces/{workspaceId}/catalogmirroring/tables?beta=true"].get | none in the corpus; successor `Discovery_ListTables /v1/workspaces/{}/catalogmirroring/tables` is new upstream | No corpus operation replaces it: the beta variant is no longer published and its released successor at the same method and path is published upstream but is not yet in the corpus. A stub can point to the successor only after the successor is added. |
| fabric/345 | Items_Bulk_Export_Item_Definitions_(beta) | `platform/swagger.json` paths["/workspaces/{workspaceId}/items/bulkExportDefinitions?beta=true"].post | none in the corpus; successor `Items_BulkExportItemDefinitions /v1/workspaces/{}/items/bulkexportdefinitions` is new upstream | No corpus operation replaces it: the beta variant is no longer published and its released successor at the same method and path is published upstream but is not yet in the corpus. A stub can point to the successor only after the successor is added. |
| fabric/346 | Items_Bulk_Import_Item_Definitions_(beta) | `platform/swagger.json` paths["/workspaces/{workspaceId}/items/bulkImportDefinitions?beta=true"].post | none in the corpus; successor `Items_BulkImportItemDefinitions /v1/workspaces/{}/items/bulkimportdefinitions` is new upstream | No corpus operation replaces it: the beta variant is no longer published and its released successor at the same method and path is published upstream but is not yet in the corpus. A stub can point to the successor only after the successor is added. |
| fabric/453 | Monitoring_Mirroring_Status_(beta) | `mirroredCatalog/swagger.json` paths["/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/mirroringStatus?beta=true"].get | none in the corpus; successor `Monitoring_GetMirroringStatus /v1/workspaces/{}/mirroredcatalogs/{}/mirroringstatus` is new upstream | No corpus operation replaces it: the beta variant is no longer published and its released successor at the same method and path is published upstream but is not yet in the corpus. A stub can point to the successor only after the successor is added. |
| fabric/454 | Refresh_Refresh_Catalog_Metadata_(beta) | `mirroredCatalog/swagger.json` paths["/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/refreshCatalogMetadata?beta=true"].post | none in the corpus; successor `Refresh_RefreshCatalogMetadata /v1/workspaces/{}/mirroredcatalogs/{}/refreshcatalogmetadata` is new upstream | No corpus operation replaces it: the beta variant is no longer published and its released successor at the same method and path is published upstream but is not yet in the corpus. A stub can point to the successor only after the successor is added. |
| fabric/455 | Monitoring_Tables_Mirroring_Status_(beta) | `mirroredCatalog/swagger.json` paths["/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/tablesMirroringStatus?beta=true"].get | none in the corpus; successor `Monitoring_ListTablesMirroringStatus /v1/workspaces/{}/mirroredcatalogs/{}/tablesmirroringstatus` is new upstream | No corpus operation replaces it: the beta variant is no longer published and its released successor at the same method and path is published upstream but is not yet in the corpus. A stub can point to the successor only after the successor is added. |
| fabric/659 | SQLPools_Get_Sql_Pools_Configuration_(beta) | `warehouse/swagger.json` paths["/workspaces/{workspaceId}/warehouses/sqlPoolsConfiguration?beta=true"].get | none in the corpus; successor `SQLPools_GetSQLPoolsConfiguration /v1/workspaces/{}/warehouses/sqlpoolsconfiguration` is new upstream | No corpus operation replaces it: the beta variant is no longer published and its released successor at the same method and path is published upstream but is not yet in the corpus. A stub can point to the successor only after the successor is added. |
| fabric/660 | SQLPools_Update_Sql_Pools_Configuration_(beta) | `warehouse/swagger.json` paths["/workspaces/{workspaceId}/warehouses/sqlPoolsConfiguration?beta=true"].patch | none in the corpus; successor `SQLPools_UpdateSQLPoolsConfiguration /v1/workspaces/{}/warehouses/sqlpoolsconfiguration` is new upstream | No corpus operation replaces it: the beta variant is no longer published and its released successor at the same method and path is published upstream but is not yet in the corpus. A stub can point to the successor only after the successor is added. |

### Deprecated but still published

| operation | operationId | date | upstream location | replaced by | basis |
| --- | --- | --- | --- | --- | --- |
| fabric/251 | Published_List_Libraries_(beta) | 2027-03-31 | `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/libraries?beta=true"].get | fabric/250 | Released twin at the same method and path; the deprecation notice links the released page. |
| fabric/253 | Published_Get_Spark_Compute_(beta) | 2027-03-31 | `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/sparkcompute?beta=true"].get | fabric/252 | Released twin at the same method and path; the deprecation notice links the released page. |
| fabric/255 | Staging_Delete_Custom_Library_(beta) | 2027-03-31 | `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"].delete | fabric/260 | The released version takes the library name in the path (DELETE .../staging/libraries/{libraryName}); the deprecation notice links staging/delete-custom-library. |
| fabric/256 | Staging_Upload_Custom_Library_(beta) | 2027-03-31 | `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries"].post | fabric/261 | The released version takes the library name in the path and an application/octet-stream body (POST .../staging/libraries/{libraryName}); the deprecation notice links staging/upload-custom-library. |
| fabric/263 | Staging_List_Libraries_(beta) | 2027-03-31 | `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=true"].get | fabric/262 | Released twin at the same method and path; the deprecation notice links the released page. |
| fabric/265 | Items_Publish_Environment_(beta) | 2027-03-31 | `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/publish?beta=true"].post | fabric/264 | Released twin at the same method and path; the deprecation notice links the released page. |
| fabric/268 | Staging_Get_Spark_Compute_(beta) | 2027-03-31 | `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=true"].get | fabric/266 | Released twin at the same method and path; the deprecation notice links the released page. |
| fabric/269 | Staging_Update_Spark_Compute_(beta) | 2027-03-31 | `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=true"].patch | fabric/267 | Released twin at the same method and path; the deprecation notice links the released page. |
| power-bi/97 | Datasets_GetGatewayDatasources | none stated | [datasets/get-gateway-datasources](https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-gateway-datasources) (updated 2026-09-15) | power-bi/101 | The Learn page says to use Get Datasources instead. |
| power-bi/98 | Datasets_SetAllDatasetConnections | none stated | [datasets/set-all-dataset-connections](https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/set-all-dataset-connections) (updated 2026-09-15) | power-bi/100, power-bi/99 | The Learn page says the call is no longer supported and to use Update Parameters or Update Datasources instead. |
| power-bi/168 | Datasets_GetGatewayDatasourcesInGroup | none stated | [datasets/get-gateway-datasources-in-group](https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-gateway-datasources-in-group) (updated 2026-05-20) | power-bi/174 | The Learn page says to use Get Datasources In Group instead. |
| power-bi/169 | Datasets_SetAllDatasetConnectionsInGroup | none stated | [datasets/set-all-dataset-connections-in-group](https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/set-all-dataset-connections-in-group) (updated 2025-02-05) | power-bi/172, power-bi/171 | The Learn page says the call is no longer supported and to use Update Parameters In Group or Update Datasources In Group instead. |

### Unresolved

- **fabric/674** `BackgroundJobs_GetExecuteJobInstance`: Not retired. The route is the job-instance Location that the published dataBuildToolJob run-on-demand example returns; no published operation describes it, at the snapshot or now. Upstream still publishes the dataBuildToolJob run-on-demand and schedule operations that produce it. Keep it; fabric/368 (JobScheduler_GetItemJobInstance) is the generic published route for the same job instance if a published operation is required.
- **power-bi/288** `Gateways_GetGatewayClusterDatasources`: Not retired by this pass. The /v2.0 route never had a Learn page or published schema (its evidence card says so); Learn still has none. Whether it is still served can only be settled by a live call.

### New — Fabric

| request | operationId | preview | location |
| --- | --- | --- | --- |
| `DELETE /v1/admin/connections/{connectionId}` | Connections_DeleteConnection |  | `admin/swagger.json` paths["/connections/{connectionId}"].delete |
| `DELETE /v1/admin/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}` | Connections_DeleteConnectionRoleAssignment |  | `admin/swagger.json` paths["/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}"].delete |
| `DELETE /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules/{actorAutoDetectionRuleId}` | SurgeProtection_DeleteActorAutoDetectionRule |  | `platform/swagger.json` paths["/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules/{actorAutoDetectionRuleId}"].delete |
| `DELETE /v1/capacities/{capacityId}/surgeProtection/blockedActors/{blockedActorId}` | SurgeProtection_DeleteBlockedActor |  | `platform/swagger.json` paths["/capacities/{capacityId}/surgeProtection/blockedActors/{blockedActorId}"].delete |
| `DELETE /v1/capacities/{capacityId}/surgeProtection/missionCriticalActors/{missionCriticalActorId}` | SurgeProtection_DeleteMissionCriticalActor |  | `platform/swagger.json` paths["/capacities/{capacityId}/surgeProtection/missionCriticalActors/{missionCriticalActorId}"].delete |
| `DELETE /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}` | BackgroundJobs_DeleteExecuteSchedule |  | `copyJob/swagger.json` paths["/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}"].delete |
| `DELETE /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}` | Items_DeleteCustomStreamConnector |  | `customStreamConnector/swagger.json` paths["/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}"].delete |
| `DELETE /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics` | Staging_DeleteDatasourceTopic |  | `dataAgent/swagger.json` paths["/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics"].delete |
| `DELETE /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}` | Items_DeleteDeploymentPlan |  | `deploymentPlan/swagger.json` paths["/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}"].delete |
| `DELETE /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}` | Items_DeleteMonitoring |  | `monitoring/swagger.json` paths["/workspaces/{workspaceId}/monitoringItems/{monitoringId}"].delete |
| `DELETE /v1/workspaces/{workspaceId}/policySets/{policySetId}` | Items_DeletePolicySet |  | `policySet/swagger.json` paths["/workspaces/{workspaceId}/policySets/{policySetId}"].delete |
| `DELETE /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/{policyRuleId}?beta=true` | PolicyRules_Delete_Policy_Rule_(beta) | yes | `policySet/swagger.json` paths["/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/{policyRuleId}?beta=true"].delete |
| `DELETE /v1/workspaces/{workspaceId}/shares/{shareId}` | Items_DeleteShare |  | `share/swagger.json` paths["/workspaces/{workspaceId}/shares/{shareId}"].delete |
| `DELETE /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}` | Items_DeleteShareSubscription |  | `shareSubscription/swagger.json` paths["/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}"].delete |
| `GET /v1/admin/connections` | Connections_ListConnections |  | `admin/swagger.json` paths["/connections"].get |
| `GET /v1/admin/connections/{connectionId}` | Connections_GetConnection |  | `admin/swagger.json` paths["/connections/{connectionId}"].get |
| `GET /v1/admin/connections/{connectionId}/roleAssignments` | Connections_ListConnectionRoleAssignments |  | `admin/swagger.json` paths["/connections/{connectionId}/roleAssignments"].get |
| `GET /v1/admin/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}` | Connections_GetConnectionRoleAssignment |  | `admin/swagger.json` paths["/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}"].get |
| `GET /v1/admin/policySets/active?beta=true` | PolicySets_Get_Active_(beta) | yes | `admin/swagger.json` paths["/policySets/active?beta=true"].get |
| `GET /v1/capacities/{capacityId}/overageConfiguration` | Capacities_GetOverageConfiguration |  | `platform/swagger.json` paths["/capacities/{capacityId}/overageConfiguration"].get |
| `GET /v1/capacities/{capacityId}/policySets/active` | Activation_GetActiveForCapacity |  | `policySet/swagger.json` paths["/capacities/{capacityId}/policySets/active"].get |
| `GET /v1/capacities/{capacityId}/surgeProtection` | SurgeProtection_GetCapacitySurgeProtection |  | `platform/swagger.json` paths["/capacities/{capacityId}/surgeProtection"].get |
| `GET /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules` | SurgeProtection_ListActorAutoDetectionRules |  | `platform/swagger.json` paths["/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules"].get |
| `GET /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules/{actorAutoDetectionRuleId}` | SurgeProtection_GetActorAutoDetectionRule |  | `platform/swagger.json` paths["/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules/{actorAutoDetectionRuleId}"].get |
| `GET /v1/capacities/{capacityId}/surgeProtection/blockedActors` | SurgeProtection_ListBlockedActors |  | `platform/swagger.json` paths["/capacities/{capacityId}/surgeProtection/blockedActors"].get |
| `GET /v1/capacities/{capacityId}/surgeProtection/blockedActors/{blockedActorId}` | SurgeProtection_GetBlockedActor |  | `platform/swagger.json` paths["/capacities/{capacityId}/surgeProtection/blockedActors/{blockedActorId}"].get |
| `GET /v1/capacities/{capacityId}/surgeProtection/missionCriticalActors` | SurgeProtection_ListMissionCriticalActors |  | `platform/swagger.json` paths["/capacities/{capacityId}/surgeProtection/missionCriticalActors"].get |
| `GET /v1/capacities/{capacityId}/surgeProtection/missionCriticalActors/{missionCriticalActorId}` | SurgeProtection_GetMissionCriticalActor |  | `platform/swagger.json` paths["/capacities/{capacityId}/surgeProtection/missionCriticalActors/{missionCriticalActorId}"].get |
| `GET /v1/workspaces/{workspaceId}/catalogmirroring/scopes` | Discovery_ListScopes |  | `mirroredCatalog/swagger.json` paths["/workspaces/{workspaceId}/catalogmirroring/scopes"].get |
| `GET /v1/workspaces/{workspaceId}/catalogmirroring/tables` | Discovery_ListTables |  | `mirroredCatalog/swagger.json` paths["/workspaces/{workspaceId}/catalogmirroring/tables"].get |
| `GET /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances` | BackgroundJobs_ListExecuteJobInstances |  | `copyJob/swagger.json` paths["/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances"].get |
| `GET /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances/{jobInstanceId}` | BackgroundJobs_GetExecuteJobInstance |  | `copyJob/swagger.json` paths["/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances/{jobInstanceId}"].get |
| `GET /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules` | BackgroundJobs_ListExecuteSchedules |  | `copyJob/swagger.json` paths["/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules"].get |
| `GET /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}` | BackgroundJobs_GetExecuteSchedule |  | `copyJob/swagger.json` paths["/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}"].get |
| `GET /v1/workspaces/{workspaceId}/customStreamConnectors` | Items_ListCustomStreamConnectors |  | `customStreamConnector/swagger.json` paths["/workspaces/{workspaceId}/customStreamConnectors"].get |
| `GET /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}` | Items_GetCustomStreamConnector |  | `customStreamConnector/swagger.json` paths["/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}"].get |
| `GET /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/topics` | Published_ListDatasourceTopics |  | `dataAgent/swagger.json` paths["/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/topics"].get |
| `GET /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/topics/content` | Published_DownloadDatasourceTopic |  | `dataAgent/swagger.json` paths["/workspaces/{workspaceId}/dataAgents/{dataAgentId}/datasources/{datasourceId}/topics/content"].get |
| `GET /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/feedback/{feedbackId}?beta=true` | Feedback_Get_Feedback_(beta) | yes | `dataAgent/swagger.json` paths["/workspaces/{workspaceId}/dataAgents/{dataAgentId}/feedback/{feedbackId}?beta=true"].get |
| `GET /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/feedback/{feedbackId}/attachments?beta=true` | Feedback_Download_Attachments_(beta) | yes | `dataAgent/swagger.json` paths["/workspaces/{workspaceId}/dataAgents/{dataAgentId}/feedback/{feedbackId}/attachments?beta=true"].get |
| `GET /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics` | Staging_ListDatasourceTopics |  | `dataAgent/swagger.json` paths["/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics"].get |
| `GET /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics/content` | Staging_DownloadDatasourceTopic |  | `dataAgent/swagger.json` paths["/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics/content"].get |
| `GET /v1/workspaces/{workspaceId}/dataflows/gen1UpgradeReadinessResults` | Upgrade_ListReadiness |  | `dataflow/swagger.json` paths["/workspaces/{workspaceId}/dataflows/gen1UpgradeReadinessResults"].get |
| `GET /v1/workspaces/{workspaceId}/deploymentPlans` | Items_ListDeploymentPlans |  | `deploymentPlan/swagger.json` paths["/workspaces/{workspaceId}/deploymentPlans"].get |
| `GET /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}` | Items_GetDeploymentPlan |  | `deploymentPlan/swagger.json` paths["/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}"].get |
| `GET /v1/workspaces/{workspaceId}/environments/{environmentId}/poolActivations` | PoolActivations_ListPoolActivations |  | `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/poolActivations"].get |
| `GET /v1/workspaces/{workspaceId}/environments/{environmentId}/poolActivations/{activationId}` | PoolActivations_GetPoolActivation |  | `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/poolActivations/{activationId}"].get |
| `GET /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/publish/log` | Staging_GetPublishLog |  | `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/publish/log"].get |
| `GET /v1/workspaces/{workspaceId}/git/connectionSettings` | Git_GetConnectionSettings | yes | `platform/swagger.json` paths["/workspaces/{workspaceId}/git/connectionSettings"].get |
| `GET /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/mirroringStatus` | Monitoring_GetMirroringStatus |  | `mirroredCatalog/swagger.json` paths["/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/mirroringStatus"].get |
| `GET /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/tablesMirroringStatus` | Monitoring_ListTablesMirroringStatus |  | `mirroredCatalog/swagger.json` paths["/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/tablesMirroringStatus"].get |
| `GET /v1/workspaces/{workspaceId}/monitoringItems` | Items_ListMonitoringItems |  | `monitoring/swagger.json` paths["/workspaces/{workspaceId}/monitoringItems"].get |
| `GET /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}` | Items_GetMonitoring |  | `monitoring/swagger.json` paths["/workspaces/{workspaceId}/monitoringItems/{monitoringId}"].get |
| `GET /v1/workspaces/{workspaceId}/policySets` | Items_ListPolicySets |  | `policySet/swagger.json` paths["/workspaces/{workspaceId}/policySets"].get |
| `GET /v1/workspaces/{workspaceId}/policySets/{policySetId}` | Items_GetPolicySet |  | `policySet/swagger.json` paths["/workspaces/{workspaceId}/policySets/{policySetId}"].get |
| `GET /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules?beta=true` | PolicyRules_List_Policy_Rules_(beta) | yes | `policySet/swagger.json` paths["/workspaces/{workspaceId}/policySets/{policySetId}/policyRules?beta=true"].get |
| `GET /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/{policyRuleId}?beta=true` | PolicyRules_Get_Policy_Rule_(beta) | yes | `policySet/swagger.json` paths["/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/{policyRuleId}?beta=true"].get |
| `GET /v1/workspaces/{workspaceId}/shares` | Items_ListShares |  | `share/swagger.json` paths["/workspaces/{workspaceId}/shares"].get |
| `GET /v1/workspaces/{workspaceId}/shares/{shareId}` | Items_GetShare |  | `share/swagger.json` paths["/workspaces/{workspaceId}/shares/{shareId}"].get |
| `GET /v1/workspaces/{workspaceId}/shareSubscriptions` | Items_ListShareSubscriptions |  | `shareSubscription/swagger.json` paths["/workspaces/{workspaceId}/shareSubscriptions"].get |
| `GET /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}` | Items_GetShareSubscription |  | `shareSubscription/swagger.json` paths["/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}"].get |
| `GET /v1/workspaces/{workspaceId}/warehouses/sqlPoolsConfiguration` | SQLPools_GetSQLPoolsConfiguration |  | `warehouse/swagger.json` paths["/workspaces/{workspaceId}/warehouses/sqlPoolsConfiguration"].get |
| `PATCH /v1/admin/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}` | Connections_UpdateConnectionRoleAssignment |  | `admin/swagger.json` paths["/connections/{connectionId}/roleAssignments/{connectionRoleAssignmentId}"].patch |
| `PATCH /v1/capacities/{capacityId}/overageConfiguration` | Capacities_UpdateOverageConfiguration |  | `platform/swagger.json` paths["/capacities/{capacityId}/overageConfiguration"].patch |
| `PATCH /v1/capacities/{capacityId}/surgeProtection` | SurgeProtection_UpdateCapacitySurgeProtection |  | `platform/swagger.json` paths["/capacities/{capacityId}/surgeProtection"].patch |
| `PATCH /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules/{actorAutoDetectionRuleId}` | SurgeProtection_UpdateActorAutoDetectionRule |  | `platform/swagger.json` paths["/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules/{actorAutoDetectionRuleId}"].patch |
| `PATCH /v1/capacities/{capacityId}/surgeProtection/blockedActors/{blockedActorId}` | SurgeProtection_UpdateBlockedActor |  | `platform/swagger.json` paths["/capacities/{capacityId}/surgeProtection/blockedActors/{blockedActorId}"].patch |
| `PATCH /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}` | BackgroundJobs_UpdateExecuteSchedule |  | `copyJob/swagger.json` paths["/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules/{scheduleId}"].patch |
| `PATCH /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}` | Items_UpdateCustomStreamConnector |  | `customStreamConnector/swagger.json` paths["/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}"].patch |
| `PATCH /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}` | Items_UpdateDeploymentPlan |  | `deploymentPlan/swagger.json` paths["/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}"].patch |
| `PATCH /v1/workspaces/{workspaceId}/git/connectionSettings` | Git_UpdateConnectionSettings | yes | `platform/swagger.json` paths["/workspaces/{workspaceId}/git/connectionSettings"].patch |
| `PATCH /v1/workspaces/{workspaceId}/items/{itemId}/logicalId` | Items_UpdateLogicalId |  | `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}/logicalId"].patch |
| `PATCH /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}` | Items_UpdateMonitoring |  | `monitoring/swagger.json` paths["/workspaces/{workspaceId}/monitoringItems/{monitoringId}"].patch |
| `PATCH /v1/workspaces/{workspaceId}/policySets/{policySetId}` | Items_UpdatePolicySet |  | `policySet/swagger.json` paths["/workspaces/{workspaceId}/policySets/{policySetId}"].patch |
| `PATCH /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/{policyRuleId}?beta=true` | PolicyRules_Update_Policy_Rule_(beta) | yes | `policySet/swagger.json` paths["/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/{policyRuleId}?beta=true"].patch |
| `PATCH /v1/workspaces/{workspaceId}/shares/{shareId}` | Items_UpdateShare |  | `share/swagger.json` paths["/workspaces/{workspaceId}/shares/{shareId}"].patch |
| `PATCH /v1/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}` | Items_UpdateShareSubscription |  | `shareSubscription/swagger.json` paths["/workspaces/{workspaceId}/shareSubscriptions/{shareSubscriptionId}"].patch |
| `PATCH /v1/workspaces/{workspaceId}/warehouses/sqlPoolsConfiguration` | SQLPools_UpdateSQLPoolsConfiguration |  | `warehouse/swagger.json` paths["/workspaces/{workspaceId}/warehouses/sqlPoolsConfiguration"].patch |
| `POST /v1/admin/connections/{connectionId}/roleAssignments` | Connections_AddConnectionRoleAssignment |  | `admin/swagger.json` paths["/connections/{connectionId}/roleAssignments"].post |
| `POST /v1/admin/workspaces/{workspaceId}/policySets/{policySetId}/activate` | PolicySets_Activate |  | `admin/swagger.json` paths["/workspaces/{workspaceId}/policySets/{policySetId}/activate"].post |
| `POST /v1/admin/workspaces/{workspaceId}/policySets/{policySetId}/deactivate` | PolicySets_Deactivate |  | `admin/swagger.json` paths["/workspaces/{workspaceId}/policySets/{policySetId}/deactivate"].post |
| `POST /v1/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules` | SurgeProtection_CreateActorAutoDetectionRule |  | `platform/swagger.json` paths["/capacities/{capacityId}/surgeProtection/actorAutoDetectionRules"].post |
| `POST /v1/capacities/{capacityId}/surgeProtection/blockedActors` | SurgeProtection_CreateBlockedActor |  | `platform/swagger.json` paths["/capacities/{capacityId}/surgeProtection/blockedActors"].post |
| `POST /v1/capacities/{capacityId}/surgeProtection/missionCriticalActors` | SurgeProtection_CreateMissionCriticalActor |  | `platform/swagger.json` paths["/capacities/{capacityId}/surgeProtection/missionCriticalActors"].post |
| `POST /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances` | BackgroundJobs_RunOnDemandExecute |  | `copyJob/swagger.json` paths["/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/instances"].post |
| `POST /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules` | BackgroundJobs_ScheduleExecute |  | `copyJob/swagger.json` paths["/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules"].post |
| `POST /v1/workspaces/{workspaceId}/customStreamConnectors` | Items_CreateCustomStreamConnector |  | `customStreamConnector/swagger.json` paths["/workspaces/{workspaceId}/customStreamConnectors"].post |
| `POST /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}/getDefinition` | Items_GetCustomStreamConnectorDefinition |  | `customStreamConnector/swagger.json` paths["/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}/getDefinition"].post |
| `POST /v1/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}/updateDefinition` | Items_UpdateCustomStreamConnectorDefinition |  | `customStreamConnector/swagger.json` paths["/workspaces/{workspaceId}/customStreamConnectors/{customStreamConnectorId}/updateDefinition"].post |
| `POST /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/feedback/search?beta=true` | Feedback_Search_Feedback_(beta) | yes | `dataAgent/swagger.json` paths["/workspaces/{workspaceId}/dataAgents/{dataAgentId}/feedback/search?beta=true"].post |
| `POST /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics/format` | Staging_FormatDatasourceTopic |  | `dataAgent/swagger.json` paths["/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics/format"].post |
| `POST /v1/workspaces/{workspaceId}/dataflows/gen1Upgrade` | Upgrade_UpgradeDataflows |  | `dataflow/swagger.json` paths["/workspaces/{workspaceId}/dataflows/gen1Upgrade"].post |
| `POST /v1/workspaces/{workspaceId}/deploymentPlans` | Items_CreateDeploymentPlan |  | `deploymentPlan/swagger.json` paths["/workspaces/{workspaceId}/deploymentPlans"].post |
| `POST /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}/getDefinition` | Items_GetDeploymentPlanDefinition |  | `deploymentPlan/swagger.json` paths["/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}/getDefinition"].post |
| `POST /v1/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}/updateDefinition` | Items_UpdateDeploymentPlanDefinition |  | `deploymentPlan/swagger.json` paths["/workspaces/{workspaceId}/deploymentPlans/{deploymentPlanId}/updateDefinition"].post |
| `POST /v1/workspaces/{workspaceId}/items/bulkExportDefinitions` | Items_BulkExportItemDefinitions |  | `platform/swagger.json` paths["/workspaces/{workspaceId}/items/bulkExportDefinitions"].post |
| `POST /v1/workspaces/{workspaceId}/items/bulkImportDefinitions` | Items_BulkImportItemDefinitions | yes | `platform/swagger.json` paths["/workspaces/{workspaceId}/items/bulkImportDefinitions"].post |
| `POST /v1/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/refreshCatalogMetadata` | Refresh_RefreshCatalogMetadata |  | `mirroredCatalog/swagger.json` paths["/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}/refreshCatalogMetadata"].post |
| `POST /v1/workspaces/{workspaceId}/monitoringItems` | Items_CreateMonitoring |  | `monitoring/swagger.json` paths["/workspaces/{workspaceId}/monitoringItems"].post |
| `POST /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/disableDataCollection` | DataCollection_Disable |  | `monitoring/swagger.json` paths["/workspaces/{workspaceId}/monitoringItems/{monitoringId}/disableDataCollection"].post |
| `POST /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/enableDataCollection` | DataCollection_Enable |  | `monitoring/swagger.json` paths["/workspaces/{workspaceId}/monitoringItems/{monitoringId}/enableDataCollection"].post |
| `POST /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/getDefinition` | Items_GetMonitoringDefinition |  | `monitoring/swagger.json` paths["/workspaces/{workspaceId}/monitoringItems/{monitoringId}/getDefinition"].post |
| `POST /v1/workspaces/{workspaceId}/monitoringItems/{monitoringId}/updateDefinition` | Items_UpdateMonitoringDefinition |  | `monitoring/swagger.json` paths["/workspaces/{workspaceId}/monitoringItems/{monitoringId}/updateDefinition"].post |
| `POST /v1/workspaces/{workspaceId}/onelake/settings/modifyAccessTimeTracking` | OneLakeSettings_ModifyAccessTimeTracking |  | `platform/swagger.json` paths["/workspaces/{workspaceId}/onelake/settings/modifyAccessTimeTracking"].post |
| `POST /v1/workspaces/{workspaceId}/onelake/settings/modifyFileSoftDelete` | OneLakeSettings_ModifyFileSoftDelete |  | `platform/swagger.json` paths["/workspaces/{workspaceId}/onelake/settings/modifyFileSoftDelete"].post |
| `POST /v1/workspaces/{workspaceId}/policySets` | Items_CreatePolicySet |  | `policySet/swagger.json` paths["/workspaces/{workspaceId}/policySets"].post |
| `POST /v1/workspaces/{workspaceId}/policySets/{policySetId}/activate` | Activation_Activate |  | `policySet/swagger.json` paths["/workspaces/{workspaceId}/policySets/{policySetId}/activate"].post |
| `POST /v1/workspaces/{workspaceId}/policySets/{policySetId}/deactivate` | Activation_Deactivate |  | `policySet/swagger.json` paths["/workspaces/{workspaceId}/policySets/{policySetId}/deactivate"].post |
| `POST /v1/workspaces/{workspaceId}/policySets/{policySetId}/getDefinition` | Items_GetPolicySetDefinition |  | `policySet/swagger.json` paths["/workspaces/{workspaceId}/policySets/{policySetId}/getDefinition"].post |
| `POST /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules?beta=true` | PolicyRules_Create_Policy_Rule_(beta) | yes | `policySet/swagger.json` paths["/workspaces/{workspaceId}/policySets/{policySetId}/policyRules?beta=true"].post |
| `POST /v1/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/replaceByPolicy?beta=true` | PolicyRules_Replace_Policy_Rules_By_Policy_(beta) | yes | `policySet/swagger.json` paths["/workspaces/{workspaceId}/policySets/{policySetId}/policyRules/replaceByPolicy?beta=true"].post |
| `POST /v1/workspaces/{workspaceId}/policySets/{policySetId}/updateDefinition` | Items_UpdatePolicySetDefinition |  | `policySet/swagger.json` paths["/workspaces/{workspaceId}/policySets/{policySetId}/updateDefinition"].post |
| `POST /v1/workspaces/{workspaceId}/reflexes/{reflexId}/queryActivations` | Activations_QueryActivations |  | `reflex/swagger.json` paths["/workspaces/{workspaceId}/reflexes/{reflexId}/queryActivations"].post |
| `POST /v1/workspaces/{workspaceId}/shares` | Items_CreateShare |  | `share/swagger.json` paths["/workspaces/{workspaceId}/shares"].post |
| `POST /v1/workspaces/{workspaceId}/shares/{shareId}/getDefinition` | Items_GetShareDefinition |  | `share/swagger.json` paths["/workspaces/{workspaceId}/shares/{shareId}/getDefinition"].post |
| `POST /v1/workspaces/{workspaceId}/shares/{shareId}/updateDefinition` | Items_UpdateShareDefinition |  | `share/swagger.json` paths["/workspaces/{workspaceId}/shares/{shareId}/updateDefinition"].post |
| `POST /v1/workspaces/{workspaceId}/shareSubscriptions` | Items_CreateShareSubscription |  | `shareSubscription/swagger.json` paths["/workspaces/{workspaceId}/shareSubscriptions"].post |
| `POST /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/getDefinition` | Items_GetWarehouseDefinition |  | `warehouse/swagger.json` paths["/workspaces/{workspaceId}/warehouses/{warehouseId}/getDefinition"].post |
| `POST /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/updateDefinition` | Items_UpdateWarehouseDefinition |  | `warehouse/swagger.json` paths["/workspaces/{workspaceId}/warehouses/{warehouseId}/updateDefinition"].post |
| `PUT /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics` | Staging_UploadDatasourceTopic |  | `dataAgent/swagger.json` paths["/workspaces/{workspaceId}/dataAgents/{dataAgentId}/staging/datasources/{datasourceId}/topics"].put |

### New — OneLake

| key | kind | location |
| --- | --- | --- |
| `Blob_Delete` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` paths["/"].delete |
| `Blob_Download` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` paths["/"].get |
| `Blob_GetAccountInfo` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?restype=account&comp=properties&_overload=getAccountInfo"].get |
| `Blob_GetLayout` | Storage, only in service version 2027-03-07 | `specification/storage/data-plane/BlobStorage/stable/2027-03-07/generated_blob.json` x-ms-paths["?comp=layout"].get |
| `Blob_SetExpiry` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=expiry"].put |
| `Blob_Undelete` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=undelete"].put |
| `Container_AcquireLease` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=lease&restype=container"].put |
| `Container_BreakLease` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=lease&restype=container&_overload=breakLease"].put |
| `Container_ChangeLease` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=lease&restype=container&_overload=changeLease"].put |
| `Container_Create` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?restype=container"].put |
| `Container_CreateSession` | Storage, only in service version 2027-03-07 | `specification/storage/data-plane/BlobStorage/stable/2027-03-07/generated_blob.json` x-ms-paths["?restype=container&comp=session"].post |
| `Container_Delete` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?restype=container&_overload=delete"].delete |
| `Container_FindBlobsByTags` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?restype=container&comp=blobs"].get |
| `Container_ListBlobFlatSegmentApacheArrow` | Storage, only in service version 2027-03-07, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2027-03-07/generated_blob.json` x-ms-paths["?restype=container&comp=list&_overload=listBlobFlatSegmentApacheArrow"].get |
| `Container_ListBlobHierarchySegment` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?restype=container&comp=list&_overload=listBlobHierarchySegment"].get |
| `Container_ListBlobHierarchySegmentApacheArrow` | Storage, only in service version 2027-03-07, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2027-03-07/generated_blob.json` x-ms-paths["?restype=container&comp=list&_overload=listBlobHierarchySegmentApacheArrow"].get |
| `Container_ListBlobs` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?restype=container&comp=list"].get |
| `Container_ReleaseLease` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=lease&restype=container&_overload=releaseLease"].put |
| `Container_Rename` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?restype=container&comp=rename"].put |
| `Container_RenewLease` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=lease&restype=container&_overload=renewLease"].put |
| `Container_Restore` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?restype=container&comp=undelete"].put |
| `Container_SetAccessPolicy` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?restype=container&comp=acl&_overload=setAccessPolicy"].put |
| `Container_SetMetadata` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?restype=container&comp=metadata"].put |
| `Container_SubmitBatch` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?restype=container&comp=batch"].post |
| `FileSystem_Create` | Storage, already published at the snapshot | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` paths["/"].put |
| `FileSystem_Delete` | Storage, already published at the snapshot | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` paths["/"].delete |
| `FileSystem_ListBlobHierarchySegment` | Storage, already published at the snapshot | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` x-ms-paths["?restype=container&comp=list"].get |
| `FileSystem_ListPaths` | Storage, already published at the snapshot | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` x-ms-paths["?resource=filesystem"].get |
| `FileSystem_SetProperties` | Storage, already published at the snapshot | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` paths["/"].patch |
| `PageBlob_GetPageRangesDiff` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=pagelist&_overload=getPageRangesDiff"].get |
| `PageBlob_Resize` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=properties&_overload=resize"].put |
| `PageBlob_SetSequenceNumber` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=properties&_overload=setSequenceNumber"].put |
| `Path_AppendData` | Storage, already published at the snapshot | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` x-ms-paths["?action=append"].patch |
| `Path_FlushData` | Storage, already published at the snapshot | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` x-ms-paths["?action=flush"].patch |
| `Path_SetAccessControl` | Storage, already published at the snapshot | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` x-ms-paths["?action=setAccessControl"].patch |
| `Path_SetAccessControlRecursive` | Storage, already published at the snapshot | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` x-ms-paths["?action=setAccessControlRecursive"].patch |
| `Service_FindBlobsByTags` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=blobs"].get |
| `Service_GetProperties` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?restype=service&comp=properties&_overload=getProperties"].get |
| `Service_GetStatistics` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?restype=service&comp=stats"].get |
| `Service_ListContainers` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=list"].get |
| `Service_ListFileSystems` | Storage, already published at the snapshot | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` paths["/"].get |
| `Service_SetProperties` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?restype=service&comp=properties"].put |
| `Service_SubmitBatch` | Storage, already published at the snapshot | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=batch"].post |
| `DELETE /iceberg/v1/{}/namespaces/{}/tables/{}` | table endpoint in the docs | `docs/onelake/table-apis/iceberg-table-apis-get-started.md#L835`<br>`docs/onelake/table-apis/iceberg-table-apis-overview.md#L118` |
| `GET /{}/v1.0/workspaces/{}/items/{}/schemas/{}/tables/{}/readstream/{}` | table endpoint in the docs | `docs/onelake/table-apis/read-table-data-rest-api.md#L55` |
| `GET /api/v2/{}/{}/endpoints` | table endpoint in the docs | `docs/onelake/table-apis/endpoint-discovery-api.md#L37`<br>`docs/onelake/table-apis/endpoint-discovery-api.md#L170` |
| `GET /common/v1/{}/{}/schemas/dbo/tables/sales_shortcut/additionalmetadata` | table endpoint in the docs | `docs/onelake/table-apis/additional-table-metadata.md#L258` |
| `GET /common/v1/{}/{}/schemas/dbo/tables/sales/additionalmetadata` | table endpoint in the docs | `docs/onelake/table-apis/additional-table-metadata.md#L70` |
| `GET /iceberg/v1/{}/namespaces/{}/tables/{}/credentials` | table endpoint in the docs | `docs/onelake/table-apis/iceberg-table-apis-get-started.md#L631`<br>`docs/onelake/table-apis/iceberg-table-apis-overview.md#L124` |
| `HEAD /iceberg/v1/{}/namespaces/{}` | table endpoint in the docs | `docs/onelake/table-apis/iceberg-table-apis-get-started.md#L385`<br>`docs/onelake/table-apis/iceberg-table-apis-overview.md#L82` |
| `HEAD /iceberg/v1/{}/namespaces/{}/tables/{}` | table endpoint in the docs | `docs/onelake/table-apis/iceberg-table-apis-get-started.md#L612`<br>`docs/onelake/table-apis/iceberg-table-apis-overview.md#L100` |
| `POST /{}/v1.0/workspaces/{}/items/{}/schemas/{}/tables/{}/read` | table endpoint in the docs | `docs/onelake/table-apis/read-table-data-rest-api.md#L36` |
| `POST /common/v1/{}/{}/schemas/dbo/tables/sales/additionalmetadata` | table endpoint in the docs | `docs/onelake/table-apis/additional-table-metadata.md#L108` |
| `POST /iceberg/v1/{}/namespaces/{}/tables` | table endpoint in the docs | `docs/onelake/table-apis/iceberg-table-apis-get-started.md#L736`<br>`docs/onelake/table-apis/iceberg-table-apis-overview.md#L106` |
| `POST /iceberg/v1/{}/namespaces/{}/tables/{}` | table endpoint in the docs | `docs/onelake/table-apis/iceberg-table-apis-get-started.md#L786`<br>`docs/onelake/table-apis/iceberg-table-apis-overview.md#L112` |

### Changed

| operation | operationId | differences | upstream location |
| --- | --- | --- | --- |
| fabric/2 | Tenants_ListCapacitiesTenantSettingsOverrides | preview: True → False | `admin/swagger.json` paths["/capacities/delegatedTenantSettingOverrides"].get |
| fabric/4 | Tenants_ListCapacityTenantSettingsOverridesByCapacityId | preview: True → False | `admin/swagger.json` paths["/capacities/{capacityId}/delegatedTenantSettingOverrides"].get |
| fabric/5 | Tenants_DeleteCapacityTenantSettingOverride | preview: True → False | `admin/swagger.json` paths["/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}"].delete |
| fabric/6 | Tenants_UpdateCapacityTenantSettingOverride | preview: True → False | `admin/swagger.json` paths["/capacities/{capacityId}/delegatedTenantSettingOverrides/{tenantSettingName}/update"].post |
| fabric/16 | Connections_CreateConnection | responses.201: +gatewayId, +myRole | `platform/swagger.json` paths["/connections"].post |
| fabric/19 | Connections_GetConnection | responses.200: +gatewayId, +myRole | `platform/swagger.json` paths["/connections/{connectionId}"].get |
| fabric/20 | Connections_UpdateConnection | responses.200: +gatewayId, +myRole | `platform/swagger.json` paths["/connections/{connectionId}"].patch |
| fabric/32 | DeploymentPipelines_DeployStageContent | parameters: +query:beta; preview: False → True | `platform/swagger.json` paths["/deploymentPipelines/{deploymentPipelineId}/deploy"].post |
| fabric/45 | Tenants_ListDomainsTenantSettingsOverrides | preview: True → False | `admin/swagger.json` paths["/domains/delegatedTenantSettingOverrides"].get |
| fabric/58 | Domains_GetDomain | parameters: −query:preview! | `admin/swagger.json` paths["/domains/{domainId}"].get |
| fabric/59 | Domains_UpdateDomain | parameters: −query:preview! | `admin/swagger.json` paths["/domains/{domainId}"].patch |
| fabric/62 | Domains_ListDomains | parameters: −query:preview! | `admin/swagger.json` paths["/domains"].get |
| fabric/63 | Domains_CreateDomain | parameters: −query:preview! | `admin/swagger.json` paths["/domains"].post |
| fabric/99 | Tenants_UpdateTenantSetting | preview: True → False | `admin/swagger.json` paths["/tenantsettings/{tenantSettingName}/update"].post |
| fabric/108 | Tenants_ListWorkspacesTenantSettingsOverrides | preview: True → False | `admin/swagger.json` paths["/workspaces/delegatedTenantSettingOverrides"].get |
| fabric/116 | Items_CreateAnomalyDetector | responses.201: +logicalId | `anomalyDetector/swagger.json` paths["/workspaces/{workspaceId}/anomalyDetectors"].post |
| fabric/118 | Items_GetAnomalyDetector | responses.200: +logicalId | `anomalyDetector/swagger.json` paths["/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"].get |
| fabric/119 | Items_UpdateAnomalyDetector | responses.200: +logicalId | `anomalyDetector/swagger.json` paths["/workspaces/{workspaceId}/anomalyDetectors/{anomalyDetectorId}"].patch |
| fabric/123 | Items_CreateApacheAirflowJob | responses.201: +logicalId | `apacheAirflowJob/swagger.json` paths["/workspaces/{workspaceId}/apacheAirflowJobs"].post |
| fabric/131 | Items_GetApacheAirflowJob | responses.200: +logicalId | `apacheAirflowJob/swagger.json` paths["/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}"].get |
| fabric/132 | Items_UpdateApacheAirflowJob | responses.200: +logicalId | `apacheAirflowJob/swagger.json` paths["/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}"].patch |
| fabric/148 | Items_CreateAppBackend | responses.201: +logicalId | `appBackend/swagger.json` paths["/workspaces/{workspaceId}/appBackends"].post |
| fabric/150 | Items_GetAppBackend | responses.200: +logicalId | `appBackend/swagger.json` paths["/workspaces/{workspaceId}/appBackends/{appBackendId}"].get |
| fabric/151 | Items_UpdateAppBackend | responses.200: +logicalId | `appBackend/swagger.json` paths["/workspaces/{workspaceId}/appBackends/{appBackendId}"].patch |
| fabric/159 | Items_CreateAzureDatabricksStorage | responses.201: +logicalId | `azureDatabricksStorage/swagger.json` paths["/workspaces/{workspaceId}/azureDatabricksStorages"].post |
| fabric/161 | Items_GetAzureDatabricksStorage | responses.200: +logicalId | `azureDatabricksStorage/swagger.json` paths["/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}"].get |
| fabric/162 | Items_UpdateAzureDatabricksStorage | responses.200: +logicalId | `azureDatabricksStorage/swagger.json` paths["/workspaces/{workspaceId}/azureDatabricksStorages/{azureDatabricksStorageId}"].patch |
| fabric/168 | Items_CreateCopyJob | responses.201: +logicalId | `copyJob/swagger.json` paths["/workspaces/{workspaceId}/copyJobs"].post |
| fabric/170 | Items_GetCopyJob | responses.200: +logicalId | `copyJob/swagger.json` paths["/workspaces/{workspaceId}/copyJobs/{copyJobId}"].get |
| fabric/171 | Items_UpdateCopyJob | responses.200: +logicalId | `copyJob/swagger.json` paths["/workspaces/{workspaceId}/copyJobs/{copyJobId}"].patch |
| fabric/176 | Items_CreateCosmosDBDatabase | responses.201: +logicalId | `cosmosDbDatabase/swagger.json` paths["/workspaces/{workspaceId}/cosmosDbDatabases"].post |
| fabric/178 | Items_GetCosmosDBDatabase | responses.200: +logicalId | `cosmosDbDatabase/swagger.json` paths["/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}"].get |
| fabric/179 | Items_UpdateCosmosDBDatabase | responses.200: +logicalId | `cosmosDbDatabase/swagger.json` paths["/workspaces/{workspaceId}/cosmosDbDatabases/{cosmosDbDatabaseId}"].patch |
| fabric/184 | Items_CreateDataAgent | responses.201: +logicalId | `dataAgent/swagger.json` paths["/workspaces/{workspaceId}/dataAgents"].post |
| fabric/186 | Items_GetDataAgent | responses.200: +logicalId | `dataAgent/swagger.json` paths["/workspaces/{workspaceId}/dataAgents/{dataAgentId}"].get |
| fabric/187 | Items_UpdateDataAgent | responses.200: +logicalId | `dataAgent/swagger.json` paths["/workspaces/{workspaceId}/dataAgents/{dataAgentId}"].patch |
| fabric/191 | Items_CreateDataBuildToolJob | responses.201: +logicalId | `dataBuildToolJob/swagger.json` paths["/workspaces/{workspaceId}/dataBuildToolJobs"].post |
| fabric/193 | Items_GetDataBuildToolJob | responses.200: +logicalId | `dataBuildToolJob/swagger.json` paths["/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}"].get |
| fabric/194 | Items_UpdateDataBuildToolJob | responses.200: +logicalId | `dataBuildToolJob/swagger.json` paths["/workspaces/{workspaceId}/dataBuildToolJobs/{dataBuildToolJobId}"].patch |
| fabric/200 | Items_CreateDataPipeline | responses.201: +logicalId | `dataPipeline/swagger.json` paths["/workspaces/{workspaceId}/dataPipelines"].post |
| fabric/202 | Items_GetDataPipeline | responses.200: +logicalId | `dataPipeline/swagger.json` paths["/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}"].get |
| fabric/203 | Items_UpdateDataPipeline | responses.200: +logicalId | `dataPipeline/swagger.json` paths["/workspaces/{workspaceId}/dataPipelines/{dataPipelineId}"].patch |
| fabric/215 | Items_CreateDataflow | responses.201: +logicalId | `dataflow/swagger.json` paths["/workspaces/{workspaceId}/dataflows"].post |
| fabric/217 | Items_GetDataflow | responses.200: +logicalId | `dataflow/swagger.json` paths["/workspaces/{workspaceId}/dataflows/{dataflowId}"].get |
| fabric/218 | Items_UpdateDataflow | responses.200: +logicalId | `dataflow/swagger.json` paths["/workspaces/{workspaceId}/dataflows/{dataflowId}"].patch |
| fabric/230 | Items_CreateDigitalTwinBuilderFlow | responses.201: +logicalId | `digitalTwinBuilderFlow/swagger.json` paths["/workspaces/{workspaceId}/digitalTwinBuilderFlows"].post |
| fabric/232 | Items_GetDigitalTwinBuilderFlow | responses.200: +logicalId | `digitalTwinBuilderFlow/swagger.json` paths["/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}"].get |
| fabric/233 | Items_UpdateDigitalTwinBuilderFlow | responses.200: +logicalId | `digitalTwinBuilderFlow/swagger.json` paths["/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}"].patch |
| fabric/237 | Items_CreateDigitalTwinBuilder | responses.201: +logicalId | `digitalTwinBuilder/swagger.json` paths["/workspaces/{workspaceId}/digitaltwinbuilders"].post |
| fabric/239 | Items_GetDigitalTwinBuilder | responses.200: +logicalId | `digitalTwinBuilder/swagger.json` paths["/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}"].get |
| fabric/240 | Items_UpdateDigitalTwinBuilder | responses.200: +logicalId | `digitalTwinBuilder/swagger.json` paths["/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}"].patch |
| fabric/244 | Items_CreateEnvironment | responses.201: +logicalId | `environment/swagger.json` paths["/workspaces/{workspaceId}/environments"].post |
| fabric/246 | Items_GetEnvironment | responses.200: +logicalId | `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}"].get |
| fabric/247 | Items_UpdateEnvironment | responses.200: +logicalId | `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}"].patch |
| fabric/252 | Published_GetSparkCompute | responses.200: +customLivePoolSettings, +customLivePoolSupport | `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/sparkcompute?beta=false"].get |
| fabric/266 | Staging_GetSparkCompute | responses.200: +customLivePoolSettings, +customLivePoolSupport | `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false"].get |
| fabric/267 | Staging_UpdateSparkCompute | body: +customLivePoolSettings, +customLivePoolSupport; responses.200: +customLivePoolSettings, +customLivePoolSupport | `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/sparkcompute?beta=false"].patch |
| fabric/272 | Items_CreateEventSchemaSet | responses.201: +logicalId | `eventSchemaSet/swagger.json` paths["/workspaces/{workspaceId}/eventSchemaSets"].post |
| fabric/274 | Items_GetEventSchemaSet | responses.200: +logicalId | `eventSchemaSet/swagger.json` paths["/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}"].get |
| fabric/275 | Items_UpdateEventSchemaSet | responses.200: +logicalId | `eventSchemaSet/swagger.json` paths["/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}"].patch |
| fabric/279 | Items_CreateEventhouse | responses.201: +logicalId | `eventhouse/swagger.json` paths["/workspaces/{workspaceId}/eventhouses"].post |
| fabric/281 | Items_GetEventhouse | responses.200: +logicalId | `eventhouse/swagger.json` paths["/workspaces/{workspaceId}/eventhouses/{eventhouseId}"].get |
| fabric/282 | Items_UpdateEventhouse | responses.200: +logicalId | `eventhouse/swagger.json` paths["/workspaces/{workspaceId}/eventhouses/{eventhouseId}"].patch |
| fabric/286 | Items_CreateEventstream | responses.201: +logicalId | `eventstream/swagger.json` paths["/workspaces/{workspaceId}/eventstreams"].post |
| fabric/288 | Items_GetEventstream | responses.200: +logicalId | `eventstream/swagger.json` paths["/workspaces/{workspaceId}/eventstreams/{eventstreamId}"].get |
| fabric/289 | Items_UpdateEventstream | responses.200: +logicalId | `eventstream/swagger.json` paths["/workspaces/{workspaceId}/eventstreams/{eventstreamId}"].patch |
| fabric/291 | Topology_GetEventstreamDestinationConnection | responses.200: +type −accessKeys, −consumerGroupName, −eventHubName, −fullyQualifiedNamespace | `eventstream/swagger.json` paths["/workspaces/{workspaceId}/eventstreams/{eventstreamId}/destinations/{destinationId}/connection"].get |
| fabric/298 | Topology_GetEventstreamSourceConnection | responses.200: +type −accessKeys, −eventHubName, −fullyQualifiedNamespace | `eventstream/swagger.json` paths["/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}/connection"].get |
| fabric/309 | Git_CommitToGit | body: +itemsWithFileSelection | `platform/swagger.json` paths["/workspaces/{workspaceId}/git/commitToGit"].post |
| fabric/310 | Git_Connect | body: +connectionSettings | `platform/swagger.json` paths["/workspaces/{workspaceId}/git/connect"].post |
| fabric/316 | Git_GetStatus | parameters: +query:includeFilesDetails | `platform/swagger.json` paths["/workspaces/{workspaceId}/git/status"].get |
| fabric/317 | Git_UpdateFromGit | parameters: +query:beta; preview: False → True | `platform/swagger.json` paths["/workspaces/{workspaceId}/git/updateFromGit"].post |
| fabric/320 | Items_CreateGraphModel | responses.201: +logicalId | `graphModel/swagger.json` paths["/workspaces/{workspaceId}/graphModels"].post |
| fabric/322 | Items_GetGraphModel | responses.200: +logicalId | `graphModel/swagger.json` paths["/workspaces/{workspaceId}/graphModels/{graphModelId}"].get |
| fabric/323 | Items_UpdateGraphModel | responses.200: +logicalId | `graphModel/swagger.json` paths["/workspaces/{workspaceId}/graphModels/{graphModelId}"].patch |
| fabric/330 | Items_CreateGraphQLApi | responses.201: +logicalId | `graphQLApi/swagger.json` paths["/workspaces/{workspaceId}/graphQLApis"].post |
| fabric/332 | Items_GetGraphQLApi | responses.200: +logicalId | `graphQLApi/swagger.json` paths["/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}"].get |
| fabric/333 | Items_UpdateGraphQLApi | responses.200: +logicalId | `graphQLApi/swagger.json` paths["/workspaces/{workspaceId}/graphQLApis/{graphQLApiId}"].patch |
| fabric/337 | Items_CreateGraphQuerySet | responses.201: +logicalId | `graphQuerySet/swagger.json` paths["/workspaces/{workspaceId}/graphQuerySets"].post |
| fabric/339 | Items_GetGraphQuerySet | responses.200: +logicalId | `graphQuerySet/swagger.json` paths["/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"].get |
| fabric/340 | Items_UpdateGraphQuerySet | responses.200: +logicalId | `graphQuerySet/swagger.json` paths["/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}"].patch |
| fabric/344 | Items_CreateItem | body: +options; responses.201: +logicalId | `platform/swagger.json` paths["/workspaces/{workspaceId}/items"].post |
| fabric/347 | Items_BulkMoveItems | preview: True → False | `platform/swagger.json` paths["/workspaces/{workspaceId}/items/bulkMove"].post |
| fabric/350 | Items_GetItem | responses.200: +logicalId | `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}"].get |
| fabric/351 | Items_UpdateItem | responses.200: +logicalId | `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}"].patch |
| fabric/376 | Items_MoveItem | preview: True → False | `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}/move"].post |
| fabric/383 | Items_UpdateItemDefinition | body: +options | `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}/updateDefinition"].post |
| fabric/386 | Items_CreateKQLDashboard | responses.201: +logicalId | `kqlDashboard/swagger.json` paths["/workspaces/{workspaceId}/kqlDashboards"].post |
| fabric/388 | Items_GetKQLDashboard | responses.200: +logicalId | `kqlDashboard/swagger.json` paths["/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}"].get |
| fabric/389 | Items_UpdateKQLDashboard | responses.200: +logicalId | `kqlDashboard/swagger.json` paths["/workspaces/{workspaceId}/kqlDashboards/{kqlDashboardId}"].patch |
| fabric/393 | Items_CreateKQLDatabase | responses.201: +logicalId | `kqlDatabase/swagger.json` paths["/workspaces/{workspaceId}/kqlDatabases"].post |
| fabric/395 | Items_GetKQLDatabase | responses.200: +logicalId | `kqlDatabase/swagger.json` paths["/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}"].get |
| fabric/396 | Items_UpdateKQLDatabase | responses.200: +logicalId | `kqlDatabase/swagger.json` paths["/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}"].patch |
| fabric/404 | Items_CreateKQLQueryset | responses.201: +logicalId | `kqlQueryset/swagger.json` paths["/workspaces/{workspaceId}/kqlQuerysets"].post |
| fabric/406 | Items_GetKQLQueryset | responses.200: +logicalId | `kqlQueryset/swagger.json` paths["/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}"].get |
| fabric/407 | Items_UpdateKQLQueryset | responses.200: +logicalId | `kqlQueryset/swagger.json` paths["/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}"].patch |
| fabric/411 | Items_CreateLakehouse | responses.201: +logicalId | `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses"].post |
| fabric/413 | Items_GetLakehouse | responses.200: +logicalId | `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses/{lakehouseId}"].get |
| fabric/414 | Items_UpdateLakehouse | responses.200: +logicalId | `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses/{lakehouseId}"].patch |
| fabric/416 | BackgroundJobs_RunOnDemandRefreshMaterializedLakeViews | preview: True → False | `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/instances"].post |
| fabric/417 | BackgroundJobs_CreateRefreshMaterializedLakeViewsSchedule | preview: True → False | `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules"].post |
| fabric/418 | BackgroundJobs_DeleteRefreshMaterializedLakeViewsSchedule | preview: True → False | `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}"].delete |
| fabric/419 | BackgroundJobs_UpdateRefreshMaterializedLakeViewsSchedule | preview: True → False | `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules/{scheduleId}"].patch |
| fabric/427 | Items_UpdateLakehouseDefinition | responses.200: +logicalId | `lakehouse/swagger.json` paths["/workspaces/{workspaceId}/lakehouses/{lakehouseId}/updateDefinition"].post |
| fabric/433 | Items_CreateMap | responses.201: +logicalId | `map/swagger.json` paths["/workspaces/{workspaceId}/maps"].post |
| fabric/435 | Items_GetMap | responses.200: +logicalId | `map/swagger.json` paths["/workspaces/{workspaceId}/maps/{mapId}"].get |
| fabric/436 | Items_UpdateMap | responses.200: +logicalId | `map/swagger.json` paths["/workspaces/{workspaceId}/maps/{mapId}"].patch |
| fabric/440 | Items_CreateMirroredAzureDatabricksCatalog | responses.201: +logicalId | `mirroredAzureDatabricksCatalog/swagger.json` paths["/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs"].post |
| fabric/442 | Items_GetMirroredAzureDatabricksCatalog | responses.200: +logicalId | `mirroredAzureDatabricksCatalog/swagger.json` paths["/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}"].get |
| fabric/443 | Items_UpdateMirroredAzureDatabricksCatalog | responses.200: +logicalId | `mirroredAzureDatabricksCatalog/swagger.json` paths["/workspaces/{workspaceId}/mirroredAzureDatabricksCatalogs/{mirroredAzureDatabricksCatalogId}"].patch |
| fabric/448 | Items_CreateMirroredCatalog | responses.201: +logicalId | `mirroredCatalog/swagger.json` paths["/workspaces/{workspaceId}/mirroredCatalogs"].post |
| fabric/450 | Items_GetMirroredCatalog | responses.200: +logicalId | `mirroredCatalog/swagger.json` paths["/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}"].get |
| fabric/451 | Items_UpdateMirroredCatalog | responses.200: +logicalId | `mirroredCatalog/swagger.json` paths["/workspaces/{workspaceId}/mirroredCatalogs/{mirroredCatalogId}"].patch |
| fabric/458 | Items_CreateMirroredDatabase | responses.201: +logicalId | `mirroredDatabase/swagger.json` paths["/workspaces/{workspaceId}/mirroredDatabases"].post |
| fabric/460 | Items_GetMirroredDatabase | responses.200: +logicalId | `mirroredDatabase/swagger.json` paths["/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}"].get |
| fabric/461 | Items_UpdateMirroredDatabase | responses.200: +logicalId | `mirroredDatabase/swagger.json` paths["/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}"].patch |
| fabric/470 | Items_CreateMLExperiment | responses.201: +logicalId | `mlExperiment/swagger.json` paths["/workspaces/{workspaceId}/mlExperiments"].post |
| fabric/472 | Items_GetMLExperiment | responses.200: +logicalId | `mlExperiment/swagger.json` paths["/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}"].get |
| fabric/473 | Items_UpdateMLExperiment | responses.200: +logicalId | `mlExperiment/swagger.json` paths["/workspaces/{workspaceId}/mlExperiments/{mlExperimentId}"].patch |
| fabric/475 | Items_CreateMLModel | responses.201: +logicalId | `mlModel/swagger.json` paths["/workspaces/{workspaceId}/mlModels"].post |
| fabric/477 | Items_GetMLModel | responses.200: +logicalId | `mlModel/swagger.json` paths["/workspaces/{workspaceId}/mlModels/{mlModelId}"].get |
| fabric/478 | Items_UpdateMLModel | responses.200: +logicalId | `mlModel/swagger.json` paths["/workspaces/{workspaceId}/mlModels/{mlModelId}"].patch |
| fabric/490 | Items_CreateMountedDataFactory | responses.201: +logicalId | `mountedDataFactory/swagger.json` paths["/workspaces/{workspaceId}/mountedDataFactories"].post |
| fabric/492 | Items_GetMountedDataFactory | responses.200: +logicalId | `mountedDataFactory/swagger.json` paths["/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}"].get |
| fabric/493 | Items_UpdateMountedDataFactory | responses.200: +logicalId | `mountedDataFactory/swagger.json` paths["/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}"].patch |
| fabric/509 | Items_CreateNotebook | responses.201: +logicalId | `notebook/swagger.json` paths["/workspaces/{workspaceId}/notebooks"].post |
| fabric/511 | Items_GetNotebook | responses.200: +logicalId | `notebook/swagger.json` paths["/workspaces/{workspaceId}/notebooks/{notebookId}"].get |
| fabric/512 | Items_UpdateNotebook | responses.200: +logicalId | `notebook/swagger.json` paths["/workspaces/{workspaceId}/notebooks/{notebookId}"].patch |
| fabric/523 | OneLakeSettings_GetSettings | responses.200: +fileSoftDelete | `platform/swagger.json` paths["/workspaces/{workspaceId}/onelake/settings"].get |
| fabric/528 | Items_CreateOntology | responses.201: +logicalId, +properties | `ontology/swagger.json` paths["/workspaces/{workspaceId}/ontologies"].post |
| fabric/530 | Items_GetOntology | responses.200: +logicalId, +properties | `ontology/swagger.json` paths["/workspaces/{workspaceId}/ontologies/{ontologyId}"].get |
| fabric/531 | Items_UpdateOntology | responses.200: +logicalId, +properties | `ontology/swagger.json` paths["/workspaces/{workspaceId}/ontologies/{ontologyId}"].patch |
| fabric/535 | Items_CreateOperationsAgent | responses.201: +logicalId | `operationsAgent/swagger.json` paths["/workspaces/{workspaceId}/operationsAgents"].post |
| fabric/537 | Items_GetOperationsAgent | responses.200: +logicalId | `operationsAgent/swagger.json` paths["/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"].get |
| fabric/538 | Items_UpdateOperationsAgent | responses.200: +logicalId | `operationsAgent/swagger.json` paths["/workspaces/{workspaceId}/operationsAgents/{operationsAgentId}"].patch |
| fabric/542 | Items_CreateOrgAppAudience | body: +definition −definition!; responses.201: +logicalId | `orgAppAudience/swagger.json` paths["/workspaces/{workspaceId}/orgAppAudiences"].post |
| fabric/544 | Items_GetOrgAppAudience | responses.200: +logicalId | `orgAppAudience/swagger.json` paths["/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}"].get |
| fabric/545 | Items_UpdateOrgAppAudience | responses.200: +logicalId | `orgAppAudience/swagger.json` paths["/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}"].patch |
| fabric/549 | Items_CreateOrgApp | responses.201: +logicalId | `orgApp/swagger.json` paths["/workspaces/{workspaceId}/orgApps"].post |
| fabric/551 | Items_GetOrgApp | responses.200: +logicalId | `orgApp/swagger.json` paths["/workspaces/{workspaceId}/orgApps/{orgAppId}"].get |
| fabric/552 | Items_UpdateOrgApp | responses.200: +logicalId | `orgApp/swagger.json` paths["/workspaces/{workspaceId}/orgApps/{orgAppId}"].patch |
| fabric/556 | Items_UpdatePaginatedReport | responses.200: +logicalId | `paginatedReport/swagger.json` paths["/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}"].patch |
| fabric/557 | Workspaces_ProvisionIdentity | responses.200: +identityReference | `platform/swagger.json` paths["/workspaces/{workspaceId}/provisionIdentity"].post |
| fabric/560 | Items_CreateReflex | responses.201: +logicalId | `reflex/swagger.json` paths["/workspaces/{workspaceId}/reflexes"].post |
| fabric/562 | Items_GetReflex | responses.200: +logicalId | `reflex/swagger.json` paths["/workspaces/{workspaceId}/reflexes/{reflexId}"].get |
| fabric/563 | Items_UpdateReflex | responses.200: +logicalId | `reflex/swagger.json` paths["/workspaces/{workspaceId}/reflexes/{reflexId}"].patch |
| fabric/568 | Items_CreateReport | body: +creationPayload, +definition −definition!; responses.201: +logicalId | `report/swagger.json` paths["/workspaces/{workspaceId}/reports"].post |
| fabric/570 | Items_GetReport | responses.200: +logicalId | `report/swagger.json` paths["/workspaces/{workspaceId}/reports/{reportId}"].get |
| fabric/571 | Items_UpdateReport | responses.200: +logicalId | `report/swagger.json` paths["/workspaces/{workspaceId}/reports/{reportId}"].patch |
| fabric/581 | Items_CreateSemanticModel | body: +creationPayload, +definition −definition!; responses.201: +logicalId | `semanticModel/swagger.json` paths["/workspaces/{workspaceId}/semanticModels"].post |
| fabric/583 | Items_GetSemanticModel | responses.200: +logicalId | `semanticModel/swagger.json` paths["/workspaces/{workspaceId}/semanticModels/{semanticModelId}"].get |
| fabric/584 | Items_UpdateSemanticModel | responses.200: +logicalId | `semanticModel/swagger.json` paths["/workspaces/{workspaceId}/semanticModels/{semanticModelId}"].patch |
| fabric/587 | Items_UpdateSemanticModelDefinition | body: +options | `semanticModel/swagger.json` paths["/workspaces/{workspaceId}/semanticModels/{semanticModelId}/updateDefinition"].post |
| fabric/589 | Items_CreateSnowflakeDatabase | responses.201: +logicalId | `snowflakeDatabase/swagger.json` paths["/workspaces/{workspaceId}/snowflakeDatabases"].post |
| fabric/591 | Items_GetSnowflakeDatabase | responses.200: +logicalId | `snowflakeDatabase/swagger.json` paths["/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}"].get |
| fabric/592 | Items_UpdateSnowflakeDatabase | responses.200: +logicalId | `snowflakeDatabase/swagger.json` paths["/workspaces/{workspaceId}/snowflakeDatabases/{snowflakeDatabaseId}"].patch |
| fabric/605 | Items_CreateSparkJobDefinition | responses.201: +logicalId | `sparkjobdefinition/swagger.json` paths["/workspaces/{workspaceId}/sparkJobDefinitions"].post |
| fabric/607 | Items_GetSparkJobDefinition | responses.200: +logicalId | `sparkjobdefinition/swagger.json` paths["/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}"].get |
| fabric/608 | Items_UpdateSparkJobDefinition | responses.200: +logicalId | `sparkjobdefinition/swagger.json` paths["/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}"].patch |
| fabric/616 | Items_CreateSQLDatabase | responses.201: +logicalId | `sqlDatabase/swagger.json` paths["/workspaces/{workspaceId}/sqlDatabases"].post |
| fabric/619 | Items_GetSQLDatabase | responses.200: +logicalId | `sqlDatabase/swagger.json` paths["/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}"].get |
| fabric/620 | Items_UpdateSQLDatabase | responses.200: +logicalId | `sqlDatabase/swagger.json` paths["/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}"].patch |
| fabric/629 | SQLAuditSettings_GetSQLAuditSettings | responses.200: +predicateExpression | `sqlEndpoint/swagger.json` paths["/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit"].get |
| fabric/630 | SQLAuditSettings_UpdateSQLAuditSettings | body: +predicateExpression; responses.200: +predicateExpression | `sqlEndpoint/swagger.json` paths["/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit"].patch |
| fabric/638 | Items_CreateUserDataFunction | responses.201: +logicalId | `userDataFunction/swagger.json` paths["/workspaces/{workspaceId}/userDataFunctions"].post |
| fabric/640 | Items_GetUserDataFunction | responses.200: +logicalId | `userDataFunction/swagger.json` paths["/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}"].get |
| fabric/641 | Items_UpdateUserDataFunction | responses.200: +logicalId | `userDataFunction/swagger.json` paths["/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}"].patch |
| fabric/646 | Items_CreateVariableLibrary | responses.201: +logicalId | `variableLibrary/swagger.json` paths["/workspaces/{workspaceId}/variableLibraries"].post |
| fabric/648 | Items_GetVariableLibrary | responses.200: +logicalId | `variableLibrary/swagger.json` paths["/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}"].get |
| fabric/649 | Items_UpdateVariableLibrary | responses.200: +logicalId | `variableLibrary/swagger.json` paths["/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}"].patch |
| fabric/653 | Items_CreateWarehouseSnapshot | responses.201: +logicalId | `warehouseSnapshot/swagger.json` paths["/workspaces/{workspaceId}/warehouseSnapshots"].post |
| fabric/655 | Items_GetWarehouseSnapshot | responses.200: +logicalId | `warehouseSnapshot/swagger.json` paths["/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"].get |
| fabric/656 | Items_UpdateWarehouseSnapshot | responses.200: +logicalId | `warehouseSnapshot/swagger.json` paths["/workspaces/{workspaceId}/warehouseSnapshots/{warehouseSnapshotId}"].patch |
| fabric/658 | Items_CreateWarehouse | body: +definition; responses.201: +logicalId | `warehouse/swagger.json` paths["/workspaces/{workspaceId}/warehouses"].post |
| fabric/661 | SQLAuditSettings_GetSQLAuditSettings | responses.200: +predicateExpression | `warehouse/swagger.json` paths["/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit"].get |
| fabric/662 | SQLAuditSettings_UpdateSQLAuditSettings | body: +predicateExpression; responses.200: +predicateExpression | `warehouse/swagger.json` paths["/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit"].patch |
| fabric/665 | Items_GetWarehouse | responses.200: +logicalId | `warehouse/swagger.json` paths["/workspaces/{workspaceId}/warehouses/{warehouseId}"].get |
| fabric/666 | Items_UpdateWarehouse | responses.200: +logicalId | `warehouse/swagger.json` paths["/workspaces/{workspaceId}/warehouses/{warehouseId}"].patch |
| fabric/676 | Items_GetPaginatedReport | responses.200: +logicalId | `paginatedReport/swagger.json` paths["/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}"].get |
| fabric/677 | Items_CreatePaginatedReport | body: +folderId; responses.201: +logicalId | `paginatedReport/swagger.json` paths["/workspaces/{workspaceId}/paginatedReports"].post |
| fabric/713 | Items_GetPlan | responses.200: +logicalId | `plan/swagger.json` paths["/workspaces/{workspaceId}/plans/{planId}"].get |
| fabric/714 | Items_UpdatePlan | responses.200: +logicalId | `plan/swagger.json` paths["/workspaces/{workspaceId}/plans/{planId}"].patch |
| fabric/715 | Items_CreatePlan | responses.201: +logicalId | `plan/swagger.json` paths["/workspaces/{workspaceId}/plans"].post |
| fabric/730 | Workspaces_SetInboundExternalDataSharesPolicy | preview: True → False | `platform/swagger.json` paths["/workspaces/{workspaceId}/networking/communicationPolicy/inbound/externalDataShares"].put |

### Divergent

| operation | operationId | differences | upstream location |
| --- | --- | --- | --- |
| fabric/105 | Workspaces_ListWorkspaces | preview: True → False | `admin/swagger.json` paths["/workspaces"].get |
| fabric/110 | Workspaces_ListNetworkingCommunicationPolicies | parameters: +query:filter | `admin/swagger.json` paths["/workspaces/networking/communicationpolicies"].get |
| fabric/139 | Settings_Update_Apache_Airflow_Job_Settings_(beta) | body: +airflowConfigurationOverrides −airflowConfigurationOverrides! | `apacheAirflowJob/swagger.json` paths["/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/environment/updateSettings?beta=true"].post |
| fabric/142 | Files_Get_Apache_Airflow_Job_File_(beta) | responses.200: +$root:string −$root:file | `apacheAirflowJob/swagger.json` paths["/workspaces/{workspaceId}/apacheAirflowJobs/{apacheAirflowJobId}/files/{filePath}?beta=true"].get |
| fabric/258 | Staging_ImportExternalLibraries | body: −$root:string | `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/importExternalLibraries"].post |
| fabric/261 | Staging_UploadCustomLibrary | body: −$root:string | `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}"].post |
| fabric/326 | Items_Get_Queryable_Graph_Type_(beta) | responses: −204 | `graphModel/swagger.json` paths["/workspaces/{workspaceId}/graphModels/{graphModelId}/getQueryableGraphType?beta=true"].get |
| fabric/349 | Items_GetItem | responses.200: −sensitivityLabel; preview: False → True | `admin/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}"].get |
| fabric/354 | OneLakeDataAccessSecurity_ListDataAccessRoles | preview: True → False | `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles"].get |
| fabric/355 | OneLakeDataAccessSecurity_CreateOrUpdateSingleDataAccessRole | parameters: −query:preview!; body: +members −members!; preview: True → False | `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles"].post |
| fabric/356 | OneLakeDataAccessSecurity_CreateOrUpdateDataAccessRoles | preview: True → False | `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles"].put |
| fabric/357 | OneLakeDataAccessSecurity_DeleteDataAccessRole | parameters: −query:preview!; preview: True → False | `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}"].delete |
| fabric/358 | OneLakeDataAccessSecurity_GetDataAccessRole | parameters: −query:preview!; preview: True → False | `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}/dataAccessRoles/{roleName}"].get |
| fabric/367 | JobScheduler_ListItemJobInstances | parameters: −query:jobType | `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}/jobs/instances"].get |
| fabric/379 | OneLakeShortcuts_CreatesShortcutsInBulk | preview: True → False | `platform/swagger.json` paths["/workspaces/{workspaceId}/items/{itemId}/shortcuts/bulkCreate"].post |
| fabric/546 | Items_GetOrgAppAudienceDefinition | parameters: +query:format | `orgAppAudience/swagger.json` paths["/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}/getDefinition"].post |
| fabric/623 | SQLAuditSettings_GetSQLAuditSettings | responses.200: +predicateExpression, +storageEndpoint | `sqlDatabase/swagger.json` paths["/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit"].get |
| fabric/624 | SQLAuditSettings_UpdateSQLAuditSettings | body: +auditActionsAndGroups, +predicateExpression; responses.200: +predicateExpression, +storageEndpoint | `sqlDatabase/swagger.json` paths["/workspaces/{workspaceId}/sqlDatabases/{sqlDatabaseId}/settings/sqlAudit"].patch |
| fabric/633 | Items_RefreshSqlEndpointMetadata | body: +tables | `sqlEndpoint/swagger.json` paths["/workspaces/{workspaceId}/sqlEndpoints/{sqlEndpointId}/refreshMetadata"].post |
| onelake/1 | Blob_DeleteImmutabilityPolicy | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=immutabilityPolicies&_overload=deleteImmutabilityPolicy"].delete |
| onelake/2 | BlockBlob_GetBlockList | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=blocklist&_overload=getBlockList"].get |
| onelake/4 | PageBlob_GetPageRanges | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=pagelist"].get |
| onelake/5 | Blob_GetTags | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=tags"].get |
| onelake/11 | BlockBlob_Query | parameters: +header:x-ms-encryption-algorithm, +header:x-ms-encryption-key, +header:x-ms-encryption-key-sha256 −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=query"].post |
| onelake/12 | Service_GetUserDelegationKey | parameters: −query:comp!, −query:restype! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?restype=service&comp=userdelegationkey"].post |
| onelake/13 | AppendBlob_Create | parameters: +header:x-ms-encryption-algorithm, +header:x-ms-encryption-key, +header:x-ms-encryption-key-sha256, +header:x-ms-encryption-scope −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["/?_overload=create"].put |
| onelake/14 | BlockBlob_UploadBlobFromUrl | parameters: +header:x-ms-access-tier, +header:x-ms-encryption-algorithm, +header:x-ms-encryption-key, +header:x-ms-encryption-key-sha256, +header:x-ms-encryption-scope −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["/?_overload=uploadBlobFromUrl"].put |
| onelake/15 | BlockBlob_Upload | parameters: +header:x-ms-access-tier, +header:x-ms-encryption-algorithm, +header:x-ms-encryption-key, +header:x-ms-encryption-key-sha256, +header:x-ms-encryption-scope −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["/?_overload=upload"].put |
| onelake/17 | Blob_CopyFromUrl | parameters: +header:x-ms-access-tier, +header:x-ms-encryption-scope −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["/?_overload=copyFromUrl"].put |
| onelake/18 | Blob_StartCopyFromUrl | parameters: +header:x-ms-access-tier −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` paths["/"].put |
| onelake/19 | BlockBlob_StageBlock | parameters: +header:x-ms-encryption-algorithm, +header:x-ms-encryption-key, +header:x-ms-encryption-key-sha256, +header:x-ms-encryption-scope −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=block"].put |
| onelake/20 | BlockBlob_StageBlockFromUrl | parameters: +header:x-ms-encryption-algorithm, +header:x-ms-encryption-key, +header:x-ms-encryption-key-sha256, +header:x-ms-encryption-scope −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=block&_overload=stageBlockFromUrl"].put |
| onelake/21 | AppendBlob_AppendBlock | parameters: +header:x-ms-encryption-algorithm, +header:x-ms-encryption-key, +header:x-ms-encryption-key-sha256, +header:x-ms-encryption-scope −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=appendblock"].put |
| onelake/22 | AppendBlob_AppendBlockFromUrl | parameters: +header:x-ms-encryption-algorithm, +header:x-ms-encryption-key, +header:x-ms-encryption-key-sha256, +header:x-ms-encryption-scope −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=appendblock&_overload=appendBlockFromUrl"].put |
| onelake/23 | BlockBlob_CommitBlockList | parameters: +header:x-ms-access-tier, +header:x-ms-encryption-algorithm, +header:x-ms-encryption-key, +header:x-ms-encryption-key-sha256, +header:x-ms-encryption-scope −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=blocklist"].put |
| onelake/24 | Blob_AbortCopyFromUrl | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=copy"].put |
| onelake/25 | Blob_SetImmutabilityPolicy | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=immutabilityPolicies"].put |
| onelake/26 | PageBlob_CopyIncremental | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=incrementalcopy"].put |
| onelake/27 | Blob_AcquireLease | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=lease"].put |
| onelake/28 | Blob_BreakLease | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=lease&_overload=breakLease"].put |
| onelake/29 | Blob_ChangeLease | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=lease&_overload=changeLease"].put |
| onelake/30 | Blob_ReleaseLease | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=lease&_overload=releaseLease"].put |
| onelake/31 | Blob_RenewLease | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=lease&_overload=renewLease"].put |
| onelake/32 | Blob_SetLegalHold | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=legalhold"].put |
| onelake/33 | Blob_SetMetadata | parameters: +header:x-ms-encryption-algorithm, +header:x-ms-encryption-key, +header:x-ms-encryption-key-sha256, +header:x-ms-encryption-scope −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=metadata"].put |
| onelake/34 | PageBlob_UploadPagesFromUrl | parameters: +header:x-ms-encryption-algorithm, +header:x-ms-encryption-key, +header:x-ms-encryption-key-sha256, +header:x-ms-encryption-scope −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=page&_overload=uploadPagesFromUrl"].put |
| onelake/35 | PageBlob_ClearPages | parameters: +header:x-ms-encryption-algorithm, +header:x-ms-encryption-key, +header:x-ms-encryption-key-sha256, +header:x-ms-encryption-scope −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=page&_overload=clearPages"].put |
| onelake/36 | PageBlob_UploadPages | parameters: +header:x-ms-encryption-algorithm, +header:x-ms-encryption-key, +header:x-ms-encryption-key-sha256, +header:x-ms-encryption-scope −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=page"].put |
| onelake/37 | Blob_SetProperties | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=properties"].put |
| onelake/38 | AppendBlob_Seal | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=seal"].put |
| onelake/39 | Blob_CreateSnapshot | parameters: +header:x-ms-encryption-algorithm, +header:x-ms-encryption-key, +header:x-ms-encryption-key-sha256, +header:x-ms-encryption-scope −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=snapshot"].put |
| onelake/40 | Blob_SetTags | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=tags&_overload=setTags"].put |
| onelake/41 | Blob_SetTier | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json` x-ms-paths["?comp=tier"].put |
| onelake/42 | Path_Delete | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID! | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` x-ms-paths["/?_overload=delete"].delete |
| onelake/43 | Path_Read | parameters: +header:x-ms-encryption-algorithm, +header:x-ms-encryption-key, +header:x-ms-encryption-key-sha256 −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID! | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` x-ms-paths["/?_overload=read"].get |
| onelake/44 | Path_GetProperties | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID! | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` x-ms-paths["/?_overload=getProperties"].head |
| onelake/46 | Path_GetProperties | parameters: +query:action −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:action! | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` x-ms-paths["/?_overload=getProperties"].head |
| onelake/47 | Path_GetProperties | parameters: +query:action −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:action! | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` x-ms-paths["/?_overload=getProperties"].head |
| onelake/48 | FileSystem_GetProperties | parameters: −path:workspaceGUID! | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` paths["/"].head |
| onelake/49 | Path_Update | parameters: +header:x-ms-acl, +header:x-ms-group, +header:x-ms-owner, +header:x-ms-permissions, +query:position −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:position! | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` x-ms-paths["/?_overload=update"].patch |
| onelake/50 | Path_Update | parameters: +header:x-ms-acl, +header:x-ms-group, +header:x-ms-owner, +header:x-ms-permissions, +query:position −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:position! | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` x-ms-paths["/?_overload=update"].patch |
| onelake/51 | Path_Update | parameters: +header:x-ms-acl, +header:x-ms-group, +header:x-ms-owner, +header:x-ms-permissions −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID! | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` x-ms-paths["/?_overload=update"].patch |
| onelake/52 | Path_Lease | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID! | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` paths["/"].post |
| onelake/53 | Path_Lease | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID! | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` paths["/"].post |
| onelake/54 | Path_Lease | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID! | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` paths["/"].post |
| onelake/55 | Path_Lease | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID! | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` paths["/"].post |
| onelake/56 | Path_Lease | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID! | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` paths["/"].post |
| onelake/57 | Path_Create | parameters: +header:x-ms-acl, +header:x-ms-encryption-algorithm, +header:x-ms-encryption-key, +header:x-ms-encryption-key-sha256, +header:x-ms-group, +header:x-ms-owner, +header:x-ms-permissions, +header:x-ms-rename-source −header:x-ms-rename-source!, −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID! | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` x-ms-paths["/?_overload=create"].put |
| onelake/58 | Path_SetExpiry | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` x-ms-paths["?comp=expiry"].put |
| onelake/59 | Path_Undelete | parameters: −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:comp! | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` x-ms-paths["?comp=undelete"].put |
| onelake/60 | Path_Create | parameters: +header:x-ms-acl, +header:x-ms-encryption-algorithm, +header:x-ms-encryption-key, +header:x-ms-encryption-key-sha256, +header:x-ms-group, +header:x-ms-owner, +header:x-ms-permissions, +query:resource −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:resource! | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` x-ms-paths["/?_overload=create"].put |
| onelake/61 | Path_Create | parameters: +header:x-ms-acl, +header:x-ms-encryption-algorithm, +header:x-ms-encryption-key, +header:x-ms-encryption-key-sha256, +header:x-ms-group, +header:x-ms-owner, +header:x-ms-permissions, +query:resource −path:itemGUID!, −path:itemRelativePath!, −path:workspaceGUID!, −query:resource! | `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json` x-ms-paths["/?_overload=create"].put |
| power-bi/10 | Capacities_AssignWorkspacesToCapacity | body: +capacityMigrationAssignments −capacityMigrationAssignments! | [admin/capacities-assign-workspaces-to-capacity](https://learn.microsoft.com/en-us/rest/api/power-bi/admin/capacities-assign-workspaces-to-capacity) (updated 2025-02-05) |
| power-bi/13 | Admin_PatchCapacityAsAdmin | body: +tenantKeyId −tenantKeyId! | [admin/patch-capacity-as-admin](https://learn.microsoft.com/en-us/rest/api/power-bi/admin/patch-capacity-as-admin) (updated 2025-03-25) |
| power-bi/15 | Admin_GetRefreshableForCapacity | responses.200: +value −averageDuration, −capacity, −configuredBy, −endTime, −group, −id, −kind, −lastRefresh, −medianDuration, −name, −refreshCount, −refreshFailures, −refreshSchedule, −refreshesPerDay, −startTime | [admin/get-refreshable-for-capacity](https://learn.microsoft.com/en-us/rest/api/power-bi/admin/get-refreshable-for-capacity) (updated 2026-01-25) |
| power-bi/55 | Admin_AddPowerBIEncryptionKey | body: +keyVaultKeyIdentifier, +name −keyVaultKeyIdentifier!, −name! | [admin/add-power-bi-encryption-key](https://learn.microsoft.com/en-us/rest/api/power-bi/admin/add-power-bi-encryption-key) (updated 2025-03-25) |
| power-bi/159 | Dataflows_SaveDataflowGenOneAsDataflowGenTwo | preview: True → False | [dataflows/save-dataflow-gen-one-as-dataflow-gen-two](https://learn.microsoft.com/en-us/rest/api/power-bi/dataflows/save-dataflow-gen-one-as-dataflow-gen-two) (updated 2026-01-27) |
| power-bi/269 | Profiles_CreateProfile | body: +displayName −displayName! | [profiles/create-profile](https://learn.microsoft.com/en-us/rest/api/power-bi/profiles/create-profile) (updated 2025-03-25) |
| power-bi/272 | Profiles_UpdateProfile | body: +displayName −displayName! | [profiles/update-profile](https://learn.microsoft.com/en-us/rest/api/power-bi/profiles/update-profile) (updated 2025-03-25) |
