from pathlib import Path as P
import os,hashlib,json,subprocess,sys,re
root=P.cwd().parent
assert P('MASTER_PROMPT.md').is_file() and P.cwd().name=='ENGGBOT_MASTERY_BOOK'
def git(*args):return subprocess.check_output(['git','--no-optional-locks',*args],cwd=root,text=True).rstrip()
old={r['path']:r for r in json.load(open('inventory/files.json'))['files']}
files={}
skip={'.git','node_modules','venv','__pycache__','.next','dist','.vercel','ENGGBOT_MASTERY_BOOK'}
for d,dirs,names in os.walk(root):
 dirs[:]=sorted(x for x in dirs if x not in skip and not (P(d)/x).is_symlink())
 for n in sorted(names):
  p=P(d)/n
  if n=='.DS_Store' or p.is_symlink():continue
  f=str(p.relative_to(root))
  r={'type':p.suffix or n,'priorLabel':old.get(f,{}).get('classification'),'size':p.stat().st_size}
  files[f]=r
  if re.search(r'(^|/)(\.env|\.cursor/|ENV_EXAMPLE|.*\.(pem|key)$)',f,re.I):
   r.update(private=True,mtime=p.stat().st_mtime_ns)
   continue
  b=p.read_bytes()
  r['sha256']=hashlib.sha256(b).hexdigest()
  if b'\0' not in b:
   try:r['lines']=len(b.decode().replace('\r\n','\n').replace('\r','\n').splitlines()) if not b else b.replace(b'\r\n',b'\n').replace(b'\r',b'\n').count(b'\n')+int(not b.endswith((b'\r',b'\n')))
   except UnicodeError:pass
state=dict(commit=git('rev-parse','HEAD'),status=git('status','--short','-uall','--','.',':!ENGGBOT_MASTERY_BOOK'),files=files)
dest=P('inventory/baseline.json')
if not dest.exists() and sys.argv[1:]==['--init']:
 with dest.open('x') as h:json.dump(state,h,indent=2)
ref=json.loads(dest.read_text())
print(len(files),state['commit'],state['status'])
print('added since historical inventory',set(files)-set(old),'absent',set(old)-set(files))
print('prior hash differences',[f for f in files.keys()&old.keys() if 'sha256' in files[f] and old[f]['sha256_16']!=files[f]['sha256'][:16]][:10])
if ref!=state:
 print('drift',[f for f in files.keys()|ref['files'].keys() if files.get(f)!=ref['files'].get(f)])
 sys.exit(1)
print('Baseline matches')
