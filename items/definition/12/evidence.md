# Item definition 12: environment

## Source

- [Environment definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/environment-definition): the parts, the members of the two YAML files and their allowed values.
- [Apache Spark runtimes in Fabric](https://learn.microsoft.com/en-us/fabric/data-engineering/runtime), which the article links to for the supported runtimes: 1.3 and 2.0.
- [Create Environment](https://learn.microsoft.com/en-us/rest/api/fabric/environment/items/create-environment) and [Update Environment Definition](https://learn.microsoft.com/en-us/rest/api/fabric/environment/items/update-environment-definition): sample requests with the same parts and no `format`.
- [Manage the environment through public APIs](https://learn.microsoft.com/en-us/fabric/data-engineering/environment-public-api): staged changes need a publish.
- [Git integration and deployment pipelines for environments](https://learn.microsoft.com/fabric/data-engineering/environment-git-and-deployment-pipeline): the same for changes from Git, the starter pool when `instance_pool_id` is removed, package versions, and the name `environment.yml`.
- [Spark compute configuration settings in Fabric environments](https://learn.microsoft.com/fabric/data-engineering/environment-manage-compute): a runtime change needs a publish, cores and memory depend on the pool's node size, and the workspace setting that lets items customize compute.
- [Manage libraries in Fabric environments](https://learn.microsoft.com/fabric/data-engineering/environment-manage-library): the custom library file types, and private feeds in the pip list.
- [Apache Spark compute in Microsoft Fabric](https://learn.microsoft.com/fabric/data-engineering/spark-compute): the node sizes, and that a starter pool has only medium nodes.

## Service behaviour

Tested on 2026-12-24 and 2026-12-25 (UTC) in a development tenant, with creates, updates and publishes of environments, and notebook runs on three of them, one of these both before and after its publish. All were on the starter pool, except one that was created with a custom pool. Each result is what Fabric answered or stored, or what the notebook found.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| The publish state reads `Success` before any publish | Seen on the three environments read before a first publish |
| `instance_pool_id` can be left out | The definition article marks it as required; the Git page lets it be removed. Left out, null and an ID of all zeros each gave the starter pool, and the stored definition leaves it out. An ID of no pool was refused with `SparkSettingsInvalidInstancePool` |
| `enable_native_execution_engine` and `enabled` can be left out | The source marks both as required. Fabric stored false for each |
| `min_executors` and `max_executors` are needed only when `enabled` is true | The source marks both as required. With `enabled` true, a create without either was refused with `SparkSettingsNumExecutorNullError`. With `enabled` false, an update without both was accepted |
| `min_executors` may equal `max_executors` | The source says it must be lower. 1 and 1 was accepted; 2 and 1 was refused with `SparkSettingsInvalidNumberExecutors`, and 0 with `SparkSettingsNumExecutorNullError` |
| `max_executors` is limited by the pool's total | The source compares it with the pool's node count. Fabric adds the driver to all executors and compares cores and memory with the pool's total, which was 80 cores and 560 GB here. 9 executors of 8 cores were accepted and 10 refused; 19 of 4 cores were accepted and 20 refused. The code was `SparkSettingsComputeExceedsPoolLimit` |
| The starter pool allows at most 8 cores and 56g for the driver and for the executor | Not in the definition article. The Spark compute page gives the node size: 8 vCores and 64 GB. 16 cores and 112g were each refused for the driver and for the executor, and the error names the pool's upper limit |
| `runtime_version` is 1.2, 1.3 or 2.0 | The runtimes page gives 1.3 and 2.0. Fabric named these three when it refused another. A notebook ran on each: 1.2 gave Spark 3.4, 1.3 Spark 3.5 and 2.0 Spark 4.1 |
| `pip` is an element of `dependencies` | The source lists it beside `dependencies`, and its example puts it inside. Beside it, the update succeeded and the pip packages were dropped |
| A version may be a range or left out, for conda and pip | The definition article gives only `==`; the Git page allows all three. Each was published, and the publish log shows the package installed. A notebook imported the two conda packages. The library lists show the range wrongly, as part of the name |
| An update removes libraries left out and keeps settings left out | The source says that an update overrides the definition. An update with only the settings removed the staged public and custom libraries, and one with only a library kept the staged settings. Seen on environments published before and never published. After the next publish the published public libraries were only those of the update, and the published settings were unchanged |
| No `format` | The source's example gives it as the text `null`. Fabric refused that on an update, and `JSON` on a create and on an update, with `InvalidDefinitionFormat`. Every other request left it out |

### Accepted without an error and without the effect meant

- `Setting/SparkCompute.yml`, the spelling in the article's text: on create Fabric stored the default settings and kept the file apart; on update the stored settings did not change. `Setting/Sparkcompute.yml` works.
- `environment.yaml`: its library was staged, although the Git page says the name must be `environment.yml`. The entry keeps the documented name.
- A `.txt` file in `Libraries/CustomLibraries/`: it was kept outside the libraries.
- A file without `dependencies`, `dependencies` as an object, and `pip` as text: no library was staged.
- An unknown member in the settings.
- A pip version that does not exist: the update was accepted and the publish failed with `EnvironmentPublishFailed`. The cause is only in the publish log.

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| Takes effect only after a publish | After a create, the published settings were still the defaults and no library was published. A notebook ran on the default runtime with none of the libraries. After the publish it ran on the runtime sent, with the Spark property and every library. Two later updates left the published settings and libraries as they were |
| `enable_native_execution_engine`, cores, memory and `max_executors` | A notebook session on runtime 2.0 showed the native engine on, 4 cores with 28g for the driver and 4 cores with 56g for the executor, and at most 2 executors, as published. On runtime 1.2 the session also showed the 2 executors published. On 1.3 it showed 199, although 2 was published |
| `instance_pool_id` takes a custom pool | An environment was created with the ID of a pool of the capacity that the workspace lists, with large nodes, 16 cores and 112g for driver and executor, and `enabled` false. Fabric stored all of it |
| Each part can be left out | Creates with no definition, with only the settings and with only the public libraries succeeded. Settings left out took the defaults |
| Custom libraries | A `.py`, a `.whl`, a `.jar` and a `.tar.gz` R package were each found by the notebook after the publish. A `.py` name with a space was staged |
| Public libraries | A conda and a pip package pinned with `==` were imported by the notebook |
| Cores, memory, `dynamic_executor_allocation` and `runtime_version` are required | A complete file without any one of them was refused: with a code that names the setting, or for `dynamic_executor_allocation` only with the general `UpdateArtifactFailure` |
| The values of cores and memory | 12 cores and 30g, sent for driver and executor together, were refused for the driver with the lists the source gives |
| Cores and memory go in any combination | Within the starter pool, 4 and 8 cores were each accepted with 28g and 56g, and driver and executor may differ |
| `spark_conf` is an object | A list was refused. A bare boolean and quoted text were each stored |
| `runtime_version` as text or number | 1.3 and 2.0 were accepted with and without quotes. A bare 2 was refused |
| An update replaces all settings in the file | `spark_conf` left out was cleared, and `enable_native_execution_engine` left out went from true to false |

### Not tested

- A settings file read back with limits of 0, which Fabric stores when dynamic allocation is off, and sent again.
- 32 and 64 cores, 224g and 400g: no pool with nodes of that size was at hand. The values rest on the source and on the lists in Fabric's refusals.
- A publish of an environment with a custom pool, and a session on it.
- A private feed in the pip list, given by an `--index-url` line with a connection ID. It needs a feed and a connection to it.
- What the settings do when the workspace does not let items customize compute. It needs a change of a workspace setting.

## Decisions

- `.platform` is left out. No create or update needed it.
- `dependencies` is required, although Fabric accepts a file without it: such a file holds no library.
- The defaults of settings left out are not in the entry: a client does not need them.
- The pool's total of cores and memory is given as a rule without numbers, because the numbers belong to the pool that was tested.
- The paths and forms that are accepted without effect are not in the entry: it gives the ones that work.
- The limit of 128 MB for all parts of one request is left out: it belongs to the create and update operations, whose pages state it.
- The content of the custom libraries is the client's own and is not described.
