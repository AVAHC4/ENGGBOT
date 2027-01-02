const draft = "  Hi  ";
const busy = false;
if (draft.trim().length > 0 && !busy) {
  console.log("Ready");
} else {
  console.log("Wait");
}
let count = 0;
for (let i = 0; i < 5; i += 2) {
  count++;
  console.log(i, count);
}
