import sys, numpy as np, trimesh
ent, sai = sys.argv[1:3]
s=trimesh.load(ent); g=list(s.geometry.values())[0]
v=g.vertices; f=g.faces
fv=v[f]  # (n,3,3)
fora=(np.abs(fv[:,:,0])>.47).any(1)|(np.abs(fv[:,:,2])>.47).any(1)
# chão: triângulos quase horizontais bem embaixo
n=g.face_normals
chao=(fv[:,:,1].max(1)< -.37)&(np.abs(n[:,1])>.9)
manter=~(fora|chao)
m=g.submesh([np.nonzero(manter)[0]],append=True)
# remove fragmentos pequenos soltos
partes=m.split(only_watertight=False)
grandes=[p for p in partes if len(p.faces)>=40]
m=trimesh.util.concatenate(grandes)
print('faces',len(g.faces),'->',len(m.faces),'bounds',m.bounds.round(3).tolist())
m.export(sai)
