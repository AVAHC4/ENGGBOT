const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const html = fs.readFileSync('examples/draft.html', 'utf8')
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1]
const items = []
let callback
const elements = {
  draft: { value: '' },
  add: { addEventListener(type, fn) {
    assert.equal(type, 'click')
    callback = fn
  } },
  history: { appendChild(item) { items.push(item) } }
}
const document = {
  getElementById(id) { return elements[id] },
  createElement(tag) { return { tag } }
}
vm.runInNewContext(script, { document }, { timeout: 500 })
assert.equal(items.length, 0)
elements.draft.value = '   '
callback()
assert.equal(items.length, 0)
elements.draft.value = '  What is RAM?  '
callback()
assert.equal(elements.draft.value, '')
elements.draft.value = '<strong>note</strong>'
callback()
assert.deepEqual(items, [
  { tag: 'li', textContent: 'What is RAM?' },
  { tag: 'li', textContent: '<strong>note</strong>' }
])
console.log('Draft handler passed in a simulated document')
