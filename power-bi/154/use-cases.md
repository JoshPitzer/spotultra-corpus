---
plane: PowerBI
spotultra_id: "154"
operation_id: Dataflows_GetDataflowDataSources
capability: dataflows/dataflow-sub-resources/get-datasources
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/datasources
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 154 — Dataflows_GetDataflowDataSources

## 1. Preparing for a gateway migration

A workspace admin is moving an on-premises data gateway to a new server and needs to know exactly which dataflows will be affected. Pulling the data source list for each dataflow shows which ones are bound to the gateway being retired, and their connection details, so the admin can re-point them before the cutover.

## 2. Diagnosing a refresh failure

A dataflow's scheduled refresh has started failing and the cause isn't obvious from the error message alone. Listing the dataflow's data sources reveals which server or feed it depends on, letting the person check whether that specific source is reachable or whether credentials have expired.

## 3. Documenting data lineage for a compliance review

An analyst assembling a lineage record for a dataflow used in a compliance report needs a definitive list of the external systems it reads from. Retrieving the data sources gives the datasource type and connection details for each one, which becomes the source-of-truth entry in the lineage documentation.
