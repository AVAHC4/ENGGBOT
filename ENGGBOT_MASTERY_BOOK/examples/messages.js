const messages = [
  { id: 1, isUser: false, content: "Welcome" },
  { id: 2, isUser: true, content: "What is RAM?" }
];
messages.push({ id: 3, isUser: true, content: "And storage?" });
const first = messages.find(m => m.isUser);
const prompts = messages.filter(m => m.isUser);
const labels = prompts.map(m => m.content);
console.log(first.content);
console.log(labels.join(" | "));
console.log(messages.slice(-2).length, messages.length);
prompts[0].content = "What is memory?";
console.log(messages[1].content, labels[0]);
