const fs = require('node:fs')
const ts = require('typescript')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const {spawnSync} = require('node:child_process')
const file = 'examples/preview.tsx'
const check = spawnSync(process.execPath, [require.resolve('typescript/lib/tsc.js'),
  '--noEmit','--strict','--skipLibCheck','--target','ES2020','--module','commonjs',
  '--jsx','react','--jsxFactory','render',file], {encoding:'utf8'})
assert.equal(check.status,0,check.stdout + check.stderr)
const code = ts.transpileModule(fs.readFileSync(file,'utf8'), {
  compilerOptions: {target:ts.ScriptTarget.ES2020, module:ts.ModuleKind.CommonJS,
    jsx:ts.JsxEmit.React, jsxFactory:'render'}
}).outputText
assert.match(code,/render\(Badge, \{ name: nameText \}\)/)
vm.runInNewContext(code,{console}, {timeout:1000})
