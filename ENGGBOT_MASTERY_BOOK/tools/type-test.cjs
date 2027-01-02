const fs = require('node:fs')
const vm = require('node:vm')
const ts = require('typescript')
const assert = require('node:assert/strict')
const {spawnSync} = require('node:child_process')
const name = process.argv[2]
assert.match(name, /^[a-z-]+$/)
const file = 'examples/' + name + '.ts'
const options = ['--noEmit','--strict','--skipLibCheck','--target','ES2020','--module','commonjs']
const check = spawnSync(process.execPath, [require.resolve('typescript/lib/tsc.js'), ...options, file], {encoding:'utf8'})
assert.equal(check.status, 0, check.stdout + check.stderr)
const source = fs.readFileSync(file,'utf8')
const code = ts.transpileModule(source, {
  compilerOptions: {target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.CommonJS}
}).outputText
vm.runInNewContext(code, {console, exports: {}}, {timeout: 1000})
