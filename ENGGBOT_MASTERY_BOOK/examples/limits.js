function chooseLimit(requested, detailed = false) {
  if (typeof requested === "number" && Number.isFinite(requested) && requested > 0) {
    return requested;
  }
  return detailed ? 12 : 6;
}
const first = chooseLimit(4, true);
console.log(first);
console.log(chooseLimit(0, true));
console.log(chooseLimit("4"));
console.log(chooseLimit());
