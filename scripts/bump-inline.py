#!/usr/bin/env python3
"""After editing ppi-inl-*.js / ppi-inl-*.css (the big code that used to be inline in index.html),
run this from the repo root: it recomputes the ?v= hash in index.html so browsers fetch the new file."""
import re,hashlib,glob
s=open('index.html').read()
for f in sorted(glob.glob('ppi-inl-*.*')):
    h=hashlib.sha1(open(f).read().encode()).hexdigest()[:8]
    s=re.sub(re.escape(f)+r'\?v=[0-9a-f]+',f+'?v='+h,s)
open('index.html','w').write(s)
print('ok')
