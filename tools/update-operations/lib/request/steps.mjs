export const changesOperation = (rule) => rule.group !== undefined;

export const stepOf = (request, role) => request.actions[request.roles[role]].step;

export const kindOf = (rule) => rule.group ?? rule.step;
