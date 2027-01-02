from pathlib import Path as P
import json,re
def read(p):return json.loads(P(p).read_text())
def save(k,v):P('coverage/'+k+'.json').write_text(json.dumps(v,indent=1,ensure_ascii=False)+'\n')
def row(source,**kw):return dict(source=source,status='planned',verification='pending',explanation=None,**kw)
s=P('MASTER_PROMPT.md').read_text()
l=['']+s.splitlines()
dirs=re.findall(r'^        (\d\d-[\w-]+)/$',s,re.M)
titles=re.findall(r'^# VOLUME \d+ — (.*)',s,re.M)
starts=[i for i,t in enumerate(l) if t.startswith('# VOLUME ')]+[1483]
spec=P('tools/syllabus.txt').read_text().splitlines()+['|'.join(str(i)+' '+l[i].split('. ',1)[1].rstrip('.') for i in range(1418,1452))]
assert len(dirs)==len(spec)==16
C=[];concepts=[];toc='# Reading order\n\nLinks open written chapters. Plain entries are planned. Each lesson assumes the preceding lesson unless its record specifies a different prerequisite.\n'
for v,line in enumerate(spec):
 d=P('volumes')/dirs[v];d.mkdir(exist_ok=True)
 h=f'{v:02} · '+titles[v]
 toc+=f'\n## [{h}]({d}/README.md)\n\n'
 detail='# '+h+'\n\n[All volumes](../../TABLE_OF_CONTENTS.md)\n'
 parts=[x.split(' ',1) for x in line.split('|')]
 for j,(a,t) in enumerate(parts):
  a=int(a);b=(int(parts[j+1][0]) if j+1<len(parts) and v!=14 else starts[v+1])-1
  if v==15:b=a
  id=f'{v:02}.{j+1:02}'
  p=d/(id+'.md')
  pre=[C[-1]['id']] if C else []
  if v==14:pre=[next(c['id'] for c in reversed(C) if c['id'].startswith('13.'))]
  if id=='15.01':pre=[c['id'] for c in C if c['id'].startswith('14.')]
  c=row(f'MASTER_PROMPT.md#{a}-{b}',id=id,title=t,requires=pre,path=str(p))
  if p.exists():c.update(status='drafted',explanation=str(p))
  C.append(c)
  topics=[(i,l[i][2:].rstrip('.')) for i in range(a,b+1) if l[i].startswith('- ')] if v<14 else []
  if not topics:topics=[(a,t)]
  for i,x in topics:concepts.append(row(f'MASTER_PROMPT.md#{i}',name=x,chapter=id,requires=pre))
  toc+='- '+(f'[{id} {t}]({p})' if p.exists() else id+' '+t)+'\n'
  detail+=f'\n## {id} '+(f'[{t}]({p.name})' if p.exists() else t)+f'\n\nPrior study — {", ".join(pre) or "none"}. Specification lines {a}–{b}.\n\n'+' · '.join(x for _,x in topics)+'\n'
 if P(f'exercises/volume-{v:02}.md').exists():
  detail+=f'\n[Volume {v} assessment](../../exercises/volume-{v:02}.md) · [Answer key](../../solutions/volume-{v:02}.md)\n'
 (d/'README.md').write_text(detail+'\nEnd with revision, practical project, oral exam, written assessment, checklist and targeted review.\n')
P('TABLE_OF_CONTENTS.md').write_text(toc)
save('chapters',C);save('concepts',concepts)
def area(f):
 for prefix,num in [('client/',2),('api/',3),('server/',4),('shared/',4),('AI_UI/src/app/',5),('AI_UI/src/components/',6),('AI_UI/src/context/',7),('AI_UI/src/lib/',7),('AI_UI/public/',8),('AI_UI/supabase/',9),('AI_UI/java-runner/',9),('AI_UI/',10)]:
  if f.startswith(prefix):return num
 return 11 if '/' in f else 1
F=[];L=[];D=[];B=read('inventory/database.json')
for f,r in read('inventory/baseline.json')['files'].items():
 id=f'14.{area(f):02}'
 x=row(f,chapter=id,requires=next(c['requires'] for c in C if c['id']==id),activity='unconfirmed',**r)
 x.update(status='discovered',verification='metadata' if r.get('private') else 'hash')
 F.append(x)
 reason='private metadata only' if r.get('private') else 'binary or empty' if not r.get('lines') else 'upstream or generated, review integration' if r['priorLabel'].startswith(('vendored','generated_artifact')) else None
 L.append(dict(row(f,first=1 if r.get('lines') else None,last=r.get('lines'),reason=reason),status='excluded' if reason else 'pending'))
 if f.endswith('.sql'):
  for i,line in enumerate(P('../'+f).read_text().splitlines(),1):
   m=re.search(r'(?i)^\s*create\s+(table|policy|trigger|index)\s+(?:if not exists )?([\w.]+)',line)
   if m:B.append(row(f,line=i,kind=m[1],name=m[2]))
 if f.endswith('package.json'):
  pkg=read('../'+f);lock=f[:-5]+'-lock.json';pk=read('../'+lock)['packages']
  for group in ['dependencies','devDependencies','optionalDependencies','peerDependencies']:
   for n,ver in pkg.get(group,{}).items():
    D.append(row(f,name=n,group=group,declared=ver,locked=pk.get('node_modules/'+n,{}).get('version'),lock=lock))
  for k,m in pk.items():
   if k:D.append(row(lock,name=k,group='lock entry',locked=m.get('version')))
save('files',F);save('source-lines',L);save('database',B);save('dependencies',D)
for k in ['functions','components','hooks','classes']:save(k,read('inventory/'+k+'.json'))
R=[row(x['file'],endpoint=x['endpoint'],methods=x['methods']) for x in read('inventory/api_routes.json')]
assert {r['source'] for r in R}=={x['source'] for x in F if x['source'].startswith('AI_UI/src/app/api/') and x['source'].endswith('/route.ts')}
save('api-routes',R)
for k,a,b in [('execution-flows','At minimum, cover:','For each journey'),('diagrams','## 9. Mandatory','Use Mermaid'),('appendices','## 12. Exhaustive','Explain every declared')]:
 start=s.index(a);end=s.index(b,start)
 rows=[row('MASTER_PROMPT.md#'+str(s.count('\n',0,m.start())+1),name=m[1]) for m in re.compile('^- (.*)',re.M).finditer(s,start,end)]
 save(k,rows)
 if k=='execution-flows':save('features',[dict(r,journey=i+1) for i,r in enumerate(rows)])
save('exercises',[row(c['path'],chapter=c['id']) for c in C])
print(len(C),len(concepts),len(F),len(D),len(R),sum(x['last'] for x in L if not x['reason']))
# Reapply the human review ledger to generated discovery data.
approved=set(read('tools/reviewed.json'))
ev=read('tools/evidence.json')
byid={x['id']:x for x in C}
assert approved<=ev.keys()
def mark(r,i,path):
 assert P(path).is_file()
 r.update(status='verified',verification=read('tools/reviews.json').get(i,'reviews/first-pass.md'),explanation=path)
for i in approved:mark(byid[i],i,byid[i]['path'])
save('chapters',C)
for k in ['exercises','concepts']:
 data=read('coverage/'+k+'.json')
 for r in data:
  i=r['chapter']
  if i in approved:
   mark(r,i,byid[i]['path'])
   if k=='exercises':r['answers']='solutions/'+i+'.md'
   else:r['examples']=ev[i]
 save(k,data)
intervals=[]
for r,x in zip(L,F):
 f=x['source']
 quotes=[(a,b,i) for i in sorted(approved) for path,a,b in ev[i] if path==f]
 if not quotes:
  intervals.append(r)
  continue
 assert not x.get('private') and all(1<=a<=b<=r['last'] for a,b,i in quotes)
 cuts=sorted({1,r['last']+1}|{n for a,b,i in quotes for n in (a,b+1)})
 for start,stop in zip(cuts,cuts[1:]):
  ids=sorted({i for a,b,i in quotes if a<=start<=b})
  segment=dict(r,first=start,last=stop-1)
  if ids:
   segment.update(status='partially explained',verification='exact excerpt',explanation=byid[ids[0]]['path'],lessons=ids)
  intervals.append(segment)
 x.update(status='partially explained',explanation=byid[quotes[0][2]]['path'],lessons=sorted({i for a,b,i in quotes}))
save('source-lines',intervals);save('files',F)
total=sum(x['last'] for x in L if not x['reason'])
partial=sum(x['last']-x['first']+1 for x in intervals if x['status']=='partially explained' and not x['reason'])
supplement=sum(x['last']-x['first']+1 for x in intervals if x['status']=='partially explained' and x['reason'])
P('coverage/coverage-report.md').write_text(f'''# Current coverage

- Reviewed lessons — {len(approved)} of {len(C)} ({100*len(approved)/len(C):.2f}% by chapter count only).
- Discovery — {len(F)} paths. {sum(not x['reason'] for x in L)} text files in the current reading queue. Remaining paths require classification, interface review or privacy exclusions.
- {total:,} provisional lines in scope. {partial} quoted lines partially explained. {total-partial:,} still pending. {supplement} additional quoted lines from generated or upstream sources are tracked outside this total. Zero lines signed off for the full encyclopedia standard.
- Complete files — 0. End-to-end journeys — 0 of 41. API bodies fully explained — 0 of 37.
- Inline teaching figures are in chapters. The 22 requested diagram categories, 31 appendices and full function, relationship and feature mappings remain open.

See source-lines.json for gap-free intervals and exclusion reasons. files.json contains historical labels and provisional destination chapters. Concept examples use exact quoted ranges. Contextual mentions receive no line credit. tools/plan.py regenerates these records from the syllabus and review ledger. Preserve future manual additions in separate inputs before regeneration.
''')
for k in ['features','execution-flows']:
 rows=read('coverage/'+k+'.json')
 rows[2].update(status='drafted',verification='source trace only',explanation='execution-journeys/03-theme.md',files=['client/src/App.tsx','client/src/components/ThemeToggle.tsx','client/src/lib/theme-animations.ts','client/src/index.css'])
 save(k,rows)
