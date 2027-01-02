async function pretendFetch(ok) {
  return { ok, json: () => Promise.resolve({ text: "Hello" }) };
}
async function read(ok) {
  try {
    const response = await pretendFetch(ok);
    if (!response.ok) throw new Error("Request failed");
    const data = await response.json();
    return data.text;
  } catch (error) {
    return error.message;
  }
}
read(true).then(text => console.log(text));
read(false).then(text => console.log(text));
console.log("Started");
