// Validate the book's search handler with a small in-memory stand-in for the document.
const fs=require('fs'),vm=require('vm'),assert=require('assert')
const page=fs.readFileSync('compiled/index.html','utf8')
const sections=Array.from(page.matchAll(/<article id="([^"]+)">([\s\S]*?)<\/article>/g),([,id,t])=>({
 id,textContent:t.replace(/<[^>]+>/g,''),querySelector:()=>({textContent:t.match(/<h1>(.*?)<\/h1>/)[1]})
})).filter(a=>a.id!=='contents')
const input={},results={replaceChildren(){this.children=[];this.textContent=''},append(...v){this.children.push(...v)},get childElementCount(){return this.children.length}}
const document={querySelector:s=>s==='input'?input:results,querySelectorAll:()=>sections,createElement:()=>({})}
vm.runInNewContext(page.match(/<script>([\s\S]+?)<\/script>/)[1],{document},{timeout:500})
for(const [value,href] of [['DeCoDeR','#c00.03'],['bookmark','#c00.05'],['kitchens','#c00.05'],['unmatched-54321',null],['',null]]){
 input.value=value;input.oninput()
 if(href)assert(results.children.some(el=>el.href===href))
 else assert.equal(results.textContent,value?'No matching sections':'')
}
console.log('Offline search logic passed in a simulated document')
