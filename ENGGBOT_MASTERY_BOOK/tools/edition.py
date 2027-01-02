from pathlib import Path as P
from markdown_it import MarkdownIt
from pygments import highlight
from pygments.lexers import get_lexer_by_name
from pygments.formatters import HtmlFormatter
import re,json,html
def color(code,lang,*args):
 if lang in ['tsx','ts','python','html','java','bash','json','diff','css','js']:return highlight(code,get_lexer_by_name(lang),HtmlFormatter(nowrap=True))
 return html.escape(code)
md=MarkdownIt('commonmark',{'highlight':color}).enable('table')
C=[x for x in json.load(open('coverage/chapters.json')) if x['status']=='verified']
title='ENGGBOT: From Zero to Source Code'
parts={'contents':'# '+title+'\n\nThe Complete Journey from an Absolute Beginner to an Independent Software Engineer\n\n**Reading edition in progress**\n\n'+''.join(f"- [{c['id']} · {c['title']}](#c{c['id']})\n" for c in C)+'\n[Word index](#words) · [Python example](#pieces) · [Answer keys](#a00.01)\n'}
for typ in ['c','a']:
 for c in C:
  i=c['id']
  t=P(c['path'] if typ=='c' else 'solutions/'+i+'.md').read_text()
  def link(m):
   x=m[1]
   if 'TABLE_OF_CONTENTS' in x:return '](#contents)'
   if 'layout.html' in x:return '](#layout)'
   if 'theme.html' in x:return '](#theme)'
   if 'values.js' in x:return '](#values)'
   if 'decisions.js' in x:return '](#decisions)'
   if 'limits.js' in x:return '](#limits)'
   if 'messages.js' in x:return '](#messages)'
   if 'rooms.js' in x:return '](#rooms)'
   if x.endswith('.mjs'):return '](#'+P(x).stem+')'
   if 'parse.js' in x:return '](#parse)'
   if 'draft.html' in x:return '](#draft)'
   if 'order.js' in x:return '](#order)'
   if 'request.js' in x:return '](#request)'
   if 'stop.js' in x:return '](#stop)'
   if 'chat.html' in x:return '](#chat)'
   if 'label.js' in x:return '](#label)'
   if x.endswith('.tsx'):return '](#'+P(x).stem+')'
   if x.endswith('.ts'):return '](#'+P(x).stem+')'
   if 'boxes.html' in x:return '](#boxes)'
   if 'colour.html' in x:return '](#colour)'
   if 'question.html' in x:return '](#question)'
   if 'note.html' in x:return '](#note)'
   if 'chat.html' in x:return '](#chat)'
   if 'exercises/volume-01.md' in x:return '](#assessment-01)'
   if 'exercises/volume-00.md' in x:return '](#assessment)'
   if 'inherit.sh' in x:return '](#inherit)'
   if 'where.sh' in x:return '](#shell)'
   if 'pieces.py' in x:return '](#pieces)'
   return '](#'+('a' if 'solutions/' in x else 'c')+P(x).stem+')'
  parts[typ+i]=re.sub(r'\]\(([^)]+)\)',link,t)
parts['words']=P('TERMINOLOGY.md').read_text()
parts['pieces']='# Offline example · pieces.py\n\nSee [00.03](#c00.03) for the prediction and instructions.\n\n```python\n'+P('examples/pieces.py').read_text()+'```\n'
if any(c['id']=='00.08' for c in C):
 parts['shell']='# Offline example · where.sh\n\nSee [00.08](#c00.08) for the practice files and instructions.\n\n```bash\n'+P('examples/where.sh').read_text()+'```\n'
if any(c['id']=='00.09' for c in C):
 parts['inherit']='# Offline example · inherit.sh\n\nSee [00.09](#c00.09) for the prediction and instructions.\n\n```bash\n'+P('examples/inherit.sh').read_text()+'```\n'
if any(c['id']=='00.16' for c in C):
 parts['contents']+=' · [Volume 0 assessment](#assessment)\n'
 parts['assessment']=P('exercises/volume-00.md').read_text().replace('../solutions/volume-00.md','#assessment-key').replace('../TABLE_OF_CONTENTS.md','#contents')
 parts['assessment-key']=P('solutions/volume-00.md').read_text().replace('../exercises/volume-00.md','#assessment')
if any(c['id']=='01.01' for c in C):
 parts['note']='# Offline example · note.html\n\nSee [01.01](#c01.01) for the exercise.\n\n```html\n'+P('examples/note.html').read_text()+'```\n'
if any(c['id']=='01.02' for c in C):
 parts['question']='# Offline example · question.html\n\nSee [01.02](#c01.02) for the exercise.\n\n```html\n'+P('examples/question.html').read_text()+'```\n'
if any(c['id']=='01.03' for c in C):
 parts['colour']='# Offline example · colour.html\n\nSee [01.03](#c01.03) for the exercise.\n\n```html\n'+P('examples/colour.html').read_text()+'```\n'
if any(c['id']=='01.04' for c in C):
 parts['boxes']='# Offline example · boxes.html\n\nSee [01.04](#c01.04) for the exercise.\n\n```html\n'+P('examples/boxes.html').read_text()+'```\n'
if any(c['id']=='01.05' for c in C):
 parts['layout']='# Offline example · layout.html\n\nSee [01.05](#c01.05) for the exercise.\n\n```html\n'+P('examples/layout.html').read_text()+'```\n'
if any(c['id']=='01.06' for c in C):
 parts['theme']='# Offline example · theme.html\n\nSee [01.06](#c01.06) for the exercise.\n\n```html\n'+P('examples/theme.html').read_text()+'```\n'
if any(c['id']=='01.07' for c in C):
 parts['values']='# Offline example · values.js\n\nSee [01.07](#c01.07) for the exercise.\n\n```js\n'+P('examples/values.js').read_text()+'```\n'
if any(c['id']=='01.08' for c in C):
 parts['decisions']='# Offline example · decisions.js\n\nSee [01.08](#c01.08) for the exercise.\n\n```js\n'+P('examples/decisions.js').read_text()+'```\n'
if any(c['id']=='01.09' for c in C):
 parts['limits']='# Offline example · limits.js\n\nSee [01.09](#c01.09) for the exercise.\n\n```js\n'+P('examples/limits.js').read_text()+'```\n'
if any(c['id']=='01.10' for c in C):
 parts['messages']='# Offline example · messages.js\n\nSee [01.10](#c01.10) for the exercise.\n\n```js\n'+P('examples/messages.js').read_text()+'```\n'
if any(c['id']=='01.11' for c in C):
 parts['rooms']='# Offline example · rooms.js\n\nSee [01.11](#c01.11) for the exercise.\n\n```js\n'+P('examples/rooms.js').read_text()+'```\n'
if any(c['id']=='01.12' for c in C):
 for stem in ('notes','use-notes'):
  parts[stem]='# Offline example · '+stem+'.mjs\n\nSee [01.12](#c01.12) for the exercise.\n\n```js\n'+P('examples/'+stem+'.mjs').read_text()+'```\n'
if any(c['id']=='01.13' for c in C):
 parts['parse']='# Offline example · parse.js\n\nSee [01.13](#c01.13) for the exercise.\n\n```js\n'+P('examples/parse.js').read_text()+'```\n'
if any(c['id']=='01.14' for c in C):
 parts['draft']='# Offline example · draft.html\n\nSee [01.14](#c01.14) for the exercise.\n\n```html\n'+P('examples/draft.html').read_text()+'```\n'
if any(c['id']=='01.15' for c in C):
 parts['order']='# Offline example · order.js\n\nSee [01.15](#c01.15) for the exercise.\n\n```js\n'+P('examples/order.js').read_text()+'```\n'
if any(c['id']=='01.16' for c in C):
 parts['request']='# Offline example · request.js\n\nSee [01.16](#c01.16) for the exercise.\n\n```js\n'+P('examples/request.js').read_text()+'```\n'
if any(c['id']=='01.17' for c in C):
 parts['stop']='# Offline example · stop.js\n\nSee [01.17](#c01.17) for the exercise.\n\n```js\n'+P('examples/stop.js').read_text()+'```\n'
if any(c['id']=='01.18' for c in C):
 parts['chat']='# Offline example · chat.html\n\nSee [01.18](#c01.18) for the exercise.\n\n```html\n'+P('examples/chat.html').read_text()+'```\n'
if any(c['id']=='01.18' for c in C):
 parts['contents']+='[Volume 1 assessment](#assessment-01)\n'
 parts['assessment-01']=P('exercises/volume-01.md').read_text().replace('../examples/chat.html','#chat').replace('../solutions/volume-01.md','#assessment-01-key').replace('../TABLE_OF_CONTENTS.md','#contents')
 parts['assessment-01-key']=P('solutions/volume-01.md').read_text().replace('../exercises/volume-01.md','#assessment-01')
if any(c['id']=='02.01' for c in C):
 parts['inference']='# Offline example · inference.ts\n\nSee [02.01](#c02.01) for the exercise.\n\n```ts\n'+P('examples/inference.ts').read_text()+'```\n'
if any(c['id']=='02.01' for c in C):
 parts['type-error']='# Diagnostic example · type-error.ts\n\nSee [02.01](#c02.01) for the expected diagnostic.\n\n```ts\n'+P('examples/type-error.ts').read_text()+'```\n'
if any(c['id']=='02.02' for c in C):
 parts['contracts']='# Offline example · contracts.ts\n\nSee [02.02](#c02.02) for the exercise.\n\n```ts\n'+P('examples/contracts.ts').read_text()+'```\n'
if any(c['id']=='02.03' for c in C):
 parts['choices']='# Offline example · choices.ts\n\nSee [02.03](#c02.03) for the exercise.\n\n```ts\n'+P('examples/choices.ts').read_text()+'```\n'
if any(c['id']=='02.04' for c in C):
 parts['guards']='# Offline example · guards.ts\n\nSee [02.04](#c02.04) for the exercise.\n\n```ts\n'+P('examples/guards.ts').read_text()+'```\n'
if any(c['id']=='02.05' for c in C):
 for filename in ['label.js','label.d.ts','label-reader.ts']:
  stem=P(filename).stem
  parts[stem]='# Offline example · '+filename+'\n\nSee [02.05](#c02.05) for the exercise.\n\n```'+P(filename).suffix[1:]+'\n'+P('examples/'+filename).read_text()+'```\n'
if any(c['id']=='02.06' for c in C):
 parts['preview']='# Offline example · preview.tsx\n\nSee [02.06](#c02.06) for the exercise.\n\n```tsx\n'+P('examples/preview.tsx').read_text()+'```\n'
out=P('compiled')
combined='\n\n'.join(f'<a id="{i}"></a>\n\n{t}' for i,t in parts.items())
(out/'reading-edition.md').write_text(combined)
body=''.join(f'<article id="{i}">'+md.render(t)+'<p><a href="#contents">↑ Contents</a></p></article>' for i,t in parts.items())
assert set(re.findall('href="#([^"]+)"',body))<=parts.keys()
style=HtmlFormatter(style='friendly').get_style_defs('code')+'''
*{box-sizing:border-box}body{margin:0;background:#faf8f2;color:#182d3a;font:19px/1.65 Georgia,serif}
main,nav{max-width:810px;margin:auto;padding:0 5%}nav{padding:1rem 5%;font:15px system-ui;background:#123745;color:white}
nav a{color:white}input{padding:.5em;max-width:55%;margin-left:1em}article{padding:3em 0;border-top:1px solid #abc}
h1,h2{font-family:system-ui;line-height:1.16;letter-spacing:-.035em}h1{font-size:clamp(2rem,5vw,3rem)}h2{font-size:1.5rem;margin-top:2em}
a{color:#006760;text-underline-offset:.18em}pre,table{overflow:auto;display:block;background:#edf2ed;padding:1em;font-size:.84em}
code{font-size:.9em}th,td{padding:.5em;text-align:left;border-bottom:1px solid #bbc}li{margin-bottom:.4em}
@media print{nav{display:none}article{break-before:page}body{font-size:11pt}pre{white-space:pre-wrap}}
'''
page='<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'</title><style>'+style+'</style><nav><a href="#contents">ENGGBOT</a><input type="search" aria-label="Search chapters" placeholder="Search chapters"><div aria-live="polite"></div></nav><main>'+body+'''</main><script>
const box=document.querySelector('input'), results=document.querySelector('nav div')
box.oninput=()=>{
 results.replaceChildren()
 const q=box.value.trim().toLowerCase()
 if(!q)return
 for(const a of document.querySelectorAll('article:not(#contents)')){
 const s=a.textContent, i=s.toLowerCase().indexOf(q)
 if(i<0)continue
 const link=document.createElement('a')
 link.href='#'+a.id
 link.textContent=a.querySelector('h1').textContent+' · …'+s.slice(Math.max(0,i-25),i+45)+'…'
 results.append(document.createElement('br'),link)
 }
 if(!results.childElementCount)results.textContent='No matching sections'
}
</script></html>'''
(out/'index.html').write_text(page)
assert page.count('<article ')==len(parts) and 'href="http' not in page and '<table>' in page
print('Checked',len(parts),'sections')
