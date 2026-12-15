# Shared long-running operation policy

The root file `lifecycle-policies.json` declares how to track the operations whose 202 variant uses `fabric_core_lro`. The same declaration applies to an initial request, a resume by operation ID and CLI deployment recovery.

| Field | Meaning |
| --- | --- |
| `status_operation`, `result_operation` | Live GET contracts for the status and result reads. Both use the same UUID path parameter on the producer’s host. The contracts own the routes. |
| `operation_id_header` | The response header containing the tracking ID. MCP also checks the Location header when supplied and sends the poll to the original service origin. |
| `state_path` | Required member of the status response. Its enum supplies the state vocabulary. |
| `pending_values`, `succeeded_values`, `failed_values` | Disjoint groups covering the declared states. An unrecognized response cannot establish success. |
| `transient_result_statuses` | HTTP statuses that leave the result pending after the operation itself has succeeded. |
| `result_status_aliases` | Maps the result read’s observed HTTP status to a producer’s result schema only when the producer declares that schema. |

The status contract is `fabric/91`, whose `status` member uses enum 150. The result contract is `fabric/92`. A result read answered with 200 can carry the body described by a create operation’s 201 variant. MCP reports the observed 200 and the selected 201 separately. A producer with no `result_status` finishes on a successful status read.

The corpus retains the state grouping, transient result responses and result mapping previously shipped in the executor. See the evidence for [Get Operation State](../../fabric/91/evidence.md) and [Get Operation Result](../../fabric/92/evidence.md). The executor controls waiting, cancellation, retry scheduling and trusted origins.

Run `node tools/job-tracking/cli.mjs check` after editing the policy, either read contract, the status enum or a producer. The check verifies the references, state groups and result mappings. Update the installed corpus and restart the client to load a changed policy.
