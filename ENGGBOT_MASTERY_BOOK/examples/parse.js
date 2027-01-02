function readLine(line) {
  if (!line.startsWith("data:")) return "skip";
  const body = line.slice(5).trim();
  if (body === "[DONE]") return "done";
  try {
    const data = JSON.parse(body);
    if (typeof data?.text !== "string") {
      throw new Error("Expected text");
    }
    return data.text.replace(/\s+/g, " ").trim();
  } catch (error) {
    return error.name;
  }
}
console.log(readLine('data: {"text":"Hi   there"}'));
console.log(readLine('data: {bad}'));
console.log(readLine('data: {"text":7}'));
console.log(readLine("data: [DONE]"));
console.log(readLine("comment"));
