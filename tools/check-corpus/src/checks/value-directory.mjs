import { checkNames, say } from "../diagnostics.mjs";
import { contractFile, valueDirectoryFile } from "../corpus/layout.mjs";
import { directoryRecords, recordAddress } from "../corpus/value-directory.mjs";
import { diagnostic, failure } from "./failure.mjs";

export const valueDirectoryCheck = { name: checkNames.valueDirectory, run };

function run(corpus) {
  return corpus.operations.flatMap((operation) => {
    const file = valueDirectoryFile(corpus.config, operation.folder);
    const document = corpus.json(file);
    const contract = corpus.json(contractFile(corpus.config, operation.folder));
    if (document === undefined || contract === undefined) return [];
    const keys = corpus.config.operation.value_record;
    const records = directoryRecords(document, keys);
    if (!Array.isArray(records)) return [failure("value_directory_malformed", file, say("directory_members_malformed", { members: keys.members }))];
    return records.flatMap((record, position) => {
      const address = recordAddress(record, corpus.config.operation.value_record);
      if (typeof address !== "string") return [failure("value_directory_malformed", file, say("directory_member_absent", { members: keys.members, position, addressKey: keys.address }))];
      if (corpus.members.resolveMember(contract, address).length > 0) return [];
      return [diagnostic("value_directory_member_unknown", file, { members: keys.members, position, address })];
    });
  });
}
