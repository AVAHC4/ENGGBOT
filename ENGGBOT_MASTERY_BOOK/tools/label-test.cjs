const fs = require('node:fs')
const {pathToFileURL} = require('node:url')
const ts = require('typescript')
const assert = require('node:assert/strict')
const {spawnSync} = require('node:child_process')
const file = 'examples/label-reader.ts'
const check = spawnSync(process.execPath, [require.resolve('typescript/lib/tsc.js'),
  '--noEmit','--strict','--skipLibCheck','--target','ES2020','--module','ESNext',file], {encoding:'utf8'})
assert.equal(check.status,0,check.stdout + check.stderr)
const code = ts.transpileModule(fs.readFileSync(file,'utf8'), {
  compilerOptions: {target:ts.ScriptTarget.ES2020,module:ts.ModuleKind.ESNext}
}).outputText
const address = pathToFileURL('examples/label.js').href
const runnable = code.replace('"./label.js"', JSON.stringify(address))
import('data:text/javascript;charset=utf-8,' + encodeURIComponent(runnable)).catch(error => {
  console.error(error)
  process.exitCode = 1
})
