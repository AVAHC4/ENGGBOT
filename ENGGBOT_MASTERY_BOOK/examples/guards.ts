type Update =
  | { kind: "word"; text: string }
  | { kind: "pause"; seconds: number };

function isUpdate(value: unknown): value is Update {
  if (typeof value !== "object" || value === null) return false;
  if (!("kind" in value)) return false;
  if (value.kind === "word") {
    return "text" in value && typeof value.text === "string";
  }
  return value.kind === "pause" && "seconds" in value &&
    typeof value.seconds === "number" && Number.isFinite(value.seconds);
}

function describe(value: unknown): string {
  if (!isUpdate(value)) return "Invalid";
  if (value.kind === "word") return value.text;
  return "Pause: " + value.seconds;
}

console.log(describe({ kind: "word", text: "Hello" }));
console.log(describe({ kind: "pause", seconds: 2 }));
console.log(describe({ kind: "word", text: 7 }));
console.log(describe(null));
