---
plane: Fabric
spotultra_id: "225"
operation_id: Items_DiscoverDataflowParameters
capability: dataflows/dataflow-parameters/discover
method: GET
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/parameters
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 225 — Items_DiscoverDataflowParameters

## Use this when

- You want to see what parameters a dataflow accepts before refreshing or executing it.
- You need to know which parameters are required versus optional so you don't miss a mandatory input.
- You want each parameter's data type and format (for example, whether a date parameter expects `yyyy-MM-dd` or a duration expects `\Pd\DTH\Hm\Ms\S`) so you can supply a correctly formatted value.
- You want to know the current default value a dataflow will use for a parameter if you don't override it at run time.
- You're building a form, script, or integration that needs to discover a dataflow's parameter list dynamically rather than hard-coding it.
- You want a description of what each parameter controls, so you understand its purpose before changing its value.
- You need to confirm whether a given dataflow is parametric at all before attempting to pass parameter overrides to it.
