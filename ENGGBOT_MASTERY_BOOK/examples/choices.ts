type Side = "left" | "right";
type Note = { id: string; text: string };
type Placed = Note & { side: Side; pinned?: boolean };
function first<T>(items: T[]): T | undefined {
  return items[0];
}
const notes: Placed[] = [{ id: "a", text: "RAM", side: "left" }];
const note = first(notes);
if (note) {
  console.log(note.text, note.side, note.pinned ?? false);
}
const names: Record<Side, string> = { left: "Start", right: "End" };
console.log(names.left, first<number>([]));
