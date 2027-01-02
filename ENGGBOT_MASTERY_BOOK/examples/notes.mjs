export function addNotes(list, ...items) {
  return [...list, ...items];
}

export default function rename(note, text) {
  return { ...note, text };
}
