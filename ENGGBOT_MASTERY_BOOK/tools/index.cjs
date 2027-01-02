// Parse text only. Never load application modules.
const ts=require('typescript'),fs=require('fs'),base=require('../inventory/baseline.json')
const out={functions:[],classes:[],components:[],modules:[],calls:[],hooks:[],database:[]}
for(const [source,r] of Object.entries(base.files)){
 if(!r.lines||! /\.[cm]?[jt]sx?$/.test(source)||/vendored|generated/.test(r.priorLabel))continue
 const file=ts.createSourceFile(source,fs.readFileSync('../'+source,'utf8'),ts.ScriptTarget.Latest,true)
 const line=n=>file.getLineAndCharacterOfPosition(n).line+1
 function walk(n,parent='module'){
 const add=(k,name,extra={})=>out[k].push({source,line:line(n.getStart(file)),end:line(n.end),name,...extra,status:'discovered',explanation:null,verification:'syntax only'})
 if(ts.isImportDeclaration(n)||ts.isExportDeclaration(n)||ts.getCombinedModifierFlags(n)&ts.ModifierFlags.Export){
 add('modules',n.moduleSpecifier?.text??n.name?.text??n.declarationList?.declarations[0]?.name?.text??'local',{kind:ts.SyntaxKind[n.kind]})}
 if(ts.isClassDeclaration(n))add('classes',n.name?.text||'default')
 if(ts.isFunctionLike(n)&&n.body){
 const name=n.name?.text??n.parent.name?.text??'anonymous'
 add('functions',name,{parent})
 if(/^[A-Z]/.test(name)&&source.endsWith('x'))add('components',name)
 if(/^use[A-Z]/.test(name))add('hooks',name)
 parent=name+'@'+line(n.getStart(file))
 }
 if(ts.isCallExpression(n)){
 const name=n.expression.name?.text??n.expression.text
 if(name)add('calls',name,{parent})
 const arg=n.arguments[0]
 if(arg&&ts.isStringLiteral(arg)){
 if(name==='from'&&/^[a-z_]+$/i.test(arg.text))add('database',arg.text,{kind:'from candidate'})
 if(name==='require'||n.expression.kind===ts.SyntaxKind.ImportKeyword)add('modules',arg.text,{kind:'runtime reference'})
 }}
 ts.forEachChild(n,c=>walk(c,parent))
 }
 walk(file)
}
for(const [k,v] of Object.entries(out)){console.log(k,v.length);fs.writeFileSync('inventory/'+k+'.json',JSON.stringify(v,null,1))}
