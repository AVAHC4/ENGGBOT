from pathlib import Path as P
import json,re,subprocess,sys
def read(p):return json.loads(P(p).read_text())
def reg(k):return read('coverage/'+k+'.json')
subprocess.run([sys.executable,'tools/baseline.py'],check=True)
base=read('inventory/baseline.json')['files']
ch={c['id']:c for c in reg('chapters')}
ev=read('tools/evidence.json')
seen=set()
for i,c in ch.items():
 assert set(c['requires'])<=seen,i
 seen.add(i)
 p=P(c['path'])
 if not p.exists():
  assert c['status']=='planned' and i not in ev
  continue
 t=p.read_text()
 assert i in ev and P('solutions/'+i+'.md').is_file() and '## Practice' in t and re.search(r'^    .+',t,re.M) and len(re.findall(r'^\d+\. ',t.split('## Practice')[1],re.M))==len(re.findall(r'^\d+\. ',P('solutions/'+i+'.md').read_text(),re.M)),i
 for f,a,b in ev[i]:
  assert f in base and 1<=a<=b<=base[f]['lines']
  snippet='\n'.join(P('../'+f).read_text().splitlines()[a-1:b])
  assert '\n'+snippet+'\n' in t,(f,a,b,repr(snippet))
 if i=='01.01':
  from html.parser import HTMLParser
  class Note(HTMLParser):
   def __init__(self):
    super().__init__()
    self.tags=[]
    self.ids=[]
    self.links=[]
    self.text=[]
   def handle_starttag(self,tag,attrs):
    if tag!='meta':self.tags.append(tag)
    attrs=dict(attrs)
    if 'id' in attrs:self.ids.append(attrs['id'])
    if 'href' in attrs:self.links.append(attrs['href'])
   def handle_endtag(self,tag):assert self.tags.pop()==tag
   def handle_data(self,data):
    if data.strip():self.text.append(data.strip())
  source=P('examples/note.html').read_text()
  assert source in t
  doc=Note()
  doc.feed(source)
  assert not doc.tags and doc.ids==['first'] and doc.links==['#first']
  assert doc.text==['Chat notes','Chat notes','Try','one','question.','Back to the note']
 if i=='01.02':
  from html.parser import HTMLParser
  class Controls(HTMLParser):
   def __init__(self):
    super().__init__()
    self.stack=[]
    self.items=[]
   def handle_starttag(self,tag,attrs):
    self.items.append((tag,dict(attrs),list(self.stack)))
    if tag not in ['meta','input']:self.stack.append(tag)
   def handle_endtag(self,tag):assert self.stack.pop()==tag
  source=P('examples/question.html').read_text()
  assert source in t
  doc=Controls()
  doc.feed(source)
  assert not doc.stack
  controls={k:v for k,v,path in doc.items if k!='button'}
  assert controls['form']=={'method':'dialog'} and 'open' in controls['dialog']
  assert controls['label']['for']==controls['input']['id'] and 'required' in controls['input']
  assert [v['type'] for k,v,path in doc.items if k=='button']==['submit','reset']
  assert all('dialog' in path and 'form' in path for k,v,path in doc.items if k in ['input','label','button'])
 if i=='01.03':
  source=P('examples/colour.html').read_text()
  assert source in t
  assert source.index('p { color: #336699; }')<source.index('.hint {')<source.index('p { color: #663399; }')
  assert source.count('<p class="hint">')==1
  assert [int(pair,16) for pair in ('33','66','99')]==[51,102,153]
 if i=='01.04':
  source=P('examples/boxes.html').read_text()
  assert source in t
  assert 'position: relative;' in source and 'position: absolute;' in source
  assert 200+2*(12+2)==228 and 200-2*(12+2)==172
 if i=='01.05':
  source=P('examples/layout.html').read_text()
  assert source in t
  assert 'grid-template-columns: 1fr 2fr' in source and 'min-width: 640px' in source and 'flex-wrap: wrap' in source
 if i=='01.06':
  source=P('examples/theme.html').read_text()
  assert source in t
  assert '.card.dark' in source and 'var(--ink)' in source and 'prefers-reduced-motion: no-preference' in source
 if i=='01.07':
  source=P('examples/values.js').read_text()
  assert source in t
  actual=subprocess.check_output(['node','examples/values.js'],text=True,timeout=5)
  assert actual=="Chat 1 2\nHello Hello\n11 2\n" and actual in t
  
 if i=='01.08':
  source=P('examples/decisions.js').read_text()
  assert source in t
  actual=subprocess.check_output(['node','examples/decisions.js'],text=True,timeout=5)
  assert actual=="Ready\n0 1\n2 2\n4 3\n" and actual in t
  
 if i=='01.09':
  source=P('examples/limits.js').read_text()
  assert source in t
  actual=subprocess.check_output(['node','examples/limits.js'],text=True,timeout=5)
  assert actual=="4\n12\n6\n6\n" and actual in t
  
 if i=='01.10':
  source=P('examples/messages.js').read_text()
  assert source in t
  actual=subprocess.check_output(['node','examples/messages.js'],text=True,timeout=5)
  assert actual=="What is RAM?\nWhat is RAM? | And storage?\n2 3\nWhat is memory? What is RAM?\n" and actual in t
  
 if i=='01.11':
  source=P('examples/rooms.js').read_text()
  assert source in t
  actual=subprocess.check_output(['node','examples/rooms.js'],text=True,timeout=5)
  assert actual=="1 2 11\nRoom A Room B\ntrue\ntrue\n" and actual in t
  
 if i=='01.12':
  assert all(P('examples/'+name+'.mjs').read_text() in t for name in ['notes','use-notes'])
  actual=subprocess.check_output(['node','examples/use-notes.mjs'],text=True,timeout=5)
  assert actual=='Draft 1 Ready\n1 3\ntrue false\n' and actual in t
 if i=='01.13':
  source=P('examples/parse.js').read_text()
  assert source in t
  actual=subprocess.check_output(['node','examples/parse.js'],text=True,timeout=5)
  assert actual=="Hi there\nSyntaxError\nError\ndone\nskip\n" and actual in t
  
 if i=='01.14':
  source=P('examples/draft.html').read_text()
  assert source in t
  subprocess.run(['node','tools/draft-test.cjs'],check=True,timeout=5)
 if i=='01.15':
  source=P('examples/order.js').read_text()
  assert source in t
  actual=subprocess.check_output(['node','examples/order.js'],text=True,timeout=5)
  assert actual=="start\nend\nafter\nmicrotask\ntimer\n" and actual in t
  
 if i=='01.16':
  source=P('examples/request.js').read_text()
  assert source in t
  actual=subprocess.check_output(['node','examples/request.js'],text=True,timeout=5)
  assert actual=="Started\nRequest failed\nHello\n" and actual in t
  
 if i=='01.17':
  source=P('examples/stop.js').read_text()
  assert source in t
  actual=subprocess.check_output(['node','examples/stop.js'],text=True,timeout=5)
  assert actual=="false\ntrue Hello\nfalse\n" and actual in t
  
 if i=='01.18':
  source=P('examples/chat.html').read_text()
  blocks=re.findall(r'```(?:html|js)\n(.*?)```',t,re.S)
  assert ''.join(blocks)==source
  subprocess.run(['node','tools/chat-test.cjs'],check=True,timeout=5)
 if i=='02.01':
  source=P('examples/inference.ts').read_text()
  assert source in t
  actual=subprocess.check_output(['node','tools/type-test.cjs','inference'],text=True,timeout=15)
  assert actual=="Questions 2 Second\n" and actual in t
  assert P('examples/type-error.ts').read_text() in t
  result=subprocess.run(['node','../node_modules/typescript/lib/tsc.js','--noEmit','--strict','--skipLibCheck','--target','ES2020','--module','commonjs','examples/type-error.ts'],capture_output=True,text=True,timeout=15)
  assert result.returncode!=0 and 'TS2322' in result.stdout and result.stdout.strip() in t
 if i=='02.02':
  source=P('examples/contracts.ts').read_text()
  assert source in t
  actual=subprocess.check_output(['node','tools/type-test.cjs','contracts'],text=True,timeout=15)
  assert actual=="Study: RAM / Storage\ntrue 2\n" and actual in t
  
 if i=='02.03':
  source=P('examples/choices.ts').read_text()
  assert source in t
  actual=subprocess.check_output(['node','tools/type-test.cjs','choices'],text=True,timeout=15)
  assert actual=="RAM left false\nStart undefined\n" and actual in t
  
 if i=='02.04':
  source=P('examples/guards.ts').read_text()
  assert source in t
  actual=subprocess.check_output(['node','tools/type-test.cjs','guards'],text=True,timeout=15)
  assert actual=="Hello\nPause: 2\nInvalid\nInvalid\n" and actual in t
  
 if i=='02.05':
  assert all(P('examples/'+name).read_text() in t for name in ['label.js','label.d.ts','label-reader.ts'])
  actual=subprocess.check_output(['node','tools/label-test.cjs'],text=True,timeout=15)
  assert actual=='[RAM]\nRAM\n' and actual in t
 if i=='02.06':
  assert P('examples/preview.tsx').read_text() in t
  actual=subprocess.check_output(['node','tools/preview-test.cjs'],text=True,timeout=15)
  assert actual=='Hello Sam\n' and actual in t
 if i=='00.10':
  assert read('inventory/baseline.json')['status'] in t
 if i=='00.09':
  assert P('examples/inherit.sh').read_text() in t
  actual=subprocess.check_output(['/bin/bash','--noprofile','--norc','examples/inherit.sh'],text=True,env={'PATH':'/usr/bin:/bin','LC_ALL':'C'}).splitlines()
  assert actual==['First: unset','Child: dark','Parent: light']
 if i=='00.08':
  assert P('examples/where.sh').read_text() in t
  lab=P.cwd()/'examples/shell-lab'
  actual=subprocess.check_output(['/bin/bash','--noprofile','--norc','examples/where.sh'],text=True,env={'PATH':'/usr/bin:/bin','LC_ALL':'C'}).splitlines()
  assert actual==['Start',str(lab),'draft.txt','notes.txt','light',str(lab.parent),'After',str(lab)]
 if i=='00.03':assert P('examples/pieces.py').read_text() in t
for p in P('.').rglob('*.md'):
 if p.name=='MASTER_PROMPT.md':continue
 t=p.read_text()
 for link in re.findall(r'\]\(([^)]+)\)',t):
  if not link.startswith(('http','#')):assert (p.parent/link.split('#')[0]).exists(),(p,link)
for p in P('.').rglob('*'):
 if not p.is_file() or p.suffix not in {'.md','.json','.csv','.html','.py','.cjs'}:continue
 assert not re.search(r'-----BEGIN (?:RSA |OPENSSH )?PRIVATE KEY-----|(?:sk-|gsk_|ghp_)[A-Za-z0-9_-]{25,}|eyJ[\w-]{20,}\.[\w-]{16,}\.|postgres(?:ql)?://[^/\s]+:[^/\s]+@',p.read_text()),p
for p in P('coverage').glob('*.json'):
 for x in read(p):
  assert {'source','verification','explanation','status'}<=x.keys()
  if 'chapter' in x:assert x['chapter'] in ch
  if x['explanation']:assert P(x['explanation']).is_file()
  if not x['source'].startswith(('MASTER_PROMPT','volumes/')):assert x['source'] in base
assert set(x['source'] for x in reg('files'))==set(base)
ends={}
for x in reg('source-lines'):
 f=x['source']
 if x.get('lessons'):assert set(x['lessons'])<=ch.keys()
 if x['first']:assert x['first']==1+ends.get(f,0) and x['last']>=x['first']
 ends[f]=x['last']
assert ends=={f:r.get('lines') for f,r in base.items()}
assert subprocess.check_output([sys.executable,'-I','-B','examples/pieces.py'],text=True)=="''\n'é'\n''\n"
print('Checked excerpts, prerequisites, example, ranges, links, secret patterns and register keys.')
print('Chapters pending',sum(c['status']=='planned' for c in ch.values()),'files awaiting complete review',sum(x['status']!='complete' for x in reg('files')))
