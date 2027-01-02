interface Note {
  id: string;
  text: string;
}
type Notebook = { title: string; notes: Note[] };
function show(book: Notebook): string {
  return book.title + ": " + book.notes.map(n => n.text).join(" / ");
}
const first = { id: "a", text: "RAM", pinned: true };
const book: Notebook = { title: "Study", notes: [first] };
book.notes.push({ id: "b", text: "Storage" });
console.log(show(book));
console.log(first.pinned, book.notes.length);
