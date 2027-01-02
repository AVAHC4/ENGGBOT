const store = new Map();
const key = "practice-draft";
const controller = new AbortController();
const signal = controller.signal;
store.set(key, JSON.stringify({ text: "Hello" }));
const timer = setTimeout(() => controller.abort(), 0);
console.log(signal.aborted);
signal.addEventListener("abort", () => {
  const draft = JSON.parse(store.get(key));
  console.log(signal.aborted, draft.text);
  store.delete(key);
  console.log(store.has(key));
});
