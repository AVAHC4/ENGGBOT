const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const file = fs.readFileSync('examples/chat.html','utf8')
const script = file.match(/<script>([\s\S]*?)<\/script>/)[1]
const nodes = {}
for (const id of ['composer','draft','history','send','stop','status']) {
  nodes[id] = {
    value: '', disabled: id === 'stop', textContent: '',
    addEventListener(type, fn) { this[type] = fn },
    focus() { this.focused = true }
  }
}
const lines = []
nodes.history.appendChild = item => lines.push(item)
const document = {
  getElementById: id => nodes[id],
  createElement: tag => ({tag})
}
const pending = new Map()
let token = 0
function setTimeout(fn, delay) {
  assert.equal(delay, 700)
  pending.set(++token, fn)
  return token
}
function clearTimeout(id) { pending.delete(id) }
function tick() {
  assert.equal(pending.size, 1)
  const [id, fn] = [...pending][0]
  pending.delete(id)
  fn()
}
function submit(text) {
  nodes.draft.value = text
  let prevented = false
  nodes.composer.submit({preventDefault() { prevented = true }})
  assert.ok(prevented)
}
vm.runInNewContext(script, {document, setTimeout, clearTimeout}, {timeout:500})
submit('   ')
assert.equal(lines.length, 0)
submit('  Hello  ')
assert.equal(nodes.draft.value, '')
assert.equal(nodes.send.disabled, true)
assert.equal(nodes.stop.disabled, false)
submit('Ignored')
assert.equal(lines.length, 2)
tick()
assert.equal(lines[1].textContent, 'Practice: I read ')
nodes.stop.click()
assert.equal(pending.size, 0)
assert.equal(nodes.status.textContent, 'Stopped')
assert.equal(nodes.send.disabled, false)
assert.equal(nodes.stop.disabled, true)
submit('<b>note</b>')
tick()
tick()
assert.equal(pending.size, 0)
assert.equal(nodes.status.textContent, 'Ready')
assert.equal(nodes.draft.focused, true)
assert.deepEqual(lines.map(item=>item.textContent),[
  'You: Hello', 'Practice: I read ',
  'You: <b>note</b>', 'Practice: I read your question.'
])
nodes.stop.click()
assert.equal(nodes.status.textContent,'Ready')
submit('Again')
nodes.stop.click()
assert.equal(pending.size,0)
assert.equal(lines[5].textContent,'Practice: ')
console.log('Chat handler passed blank input, duplicate submit, stop and restart tests')
