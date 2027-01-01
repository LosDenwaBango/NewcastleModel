c=open('centre.js').read();q=open('street.js').read().strip()[:-1]+open('mil.js').read()+open('life.js').read()+open('mary.js').read()+open('helix.js').read()+'}';A,Z='/*STREET*/','/*END STREET*/'
open('centre.js','w').write(c[:c.index(A)]+A+'\n'+q+'\n'+Z+c[c.index(Z)+len(Z):])
c=open('centre.js').read();A,Z='/*GATES*/','/*END GATES*/'
if A not in c:c=c.replace('{// ---------- the Law Courts, 1990',A+Z+'\n{// ---------- the Law Courts, 1990',1)
open('centre.js','w').write(c[:c.index(A)]+A+'\n'+open('gates.js').read()+'\n'+open('uni.js').read().rstrip()[:-1]+'\n'+open('gnr.js').read()+'\n'+open('jes.js').read()+'\n'+open('leaz.js').read()+'\n'+open('hill.js').read()+'\n'+open('nbs.js').read()+'\n'+open('holy.js').read()+'\n'+open('swan.js').read()+'\n'+open('byker.js').read()+'\n'+open('fuel.js').read()+'\n'+open('coop.js').read()+'\n'+open('park.js').read()+'\n'+open('mill.js').read()+'\n'+open('terr.js').read()+'}\n'+'\n'+open('boul.js').read()+Z+c[c.index(Z)+len(Z):])
