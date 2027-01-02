import rename, { addNotes } from "./notes.mjs";

const start = [{ id: 1, text: "Draft" }];
const [first] = start;
const changed = rename(first, "Ready");
const { id, text: label } = changed;
const all = addNotes(start, changed, { id: 2, text: "Next" });
console.log(first.text, id, label);
console.log(start.length, all.length);
console.log(all[0] === first, changed === first);
