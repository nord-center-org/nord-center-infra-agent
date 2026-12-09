# -*- coding: utf-8 -*-
import sys, numpy as np, trimesh
from PIL import Image
glb, ref, sai, previa = sys.argv[1:5]
s=trimesh.load(glb); g=list(s.geometry.values())[0]
tex=np.asarray(g.visual.material.baseColorTexture.convert('RGB')).astype(np.float64)
r=np.asarray(Image.open(ref).convert('RGBA')).astype(np.float64)
rv=r[r[:,:,3]>200][:,:3]
# só pixels usados pela malha: amostra a textura nos UVs dos vértices
uv=g.visual.uv; h,w=tex.shape[:2]
px=np.clip((uv[:,0]*(w-1)).astype(int),0,w-1); py=np.clip(((1-uv[:,1])*(h-1)).astype(int),0,h-1)
tv=tex[py,px]
lum=lambda a: a[...,0]*.299+a[...,1]*.587+a[...,2]*.114
q=np.linspace(0,1,256)
fq=np.quantile(lum(tv),q); aq=np.quantile(lum(rv),q)
L=lum(tex); L2=np.interp(L,fq,aq)
fator=(L2+1)/(L+1)
fator=1+(fator-1)*float(sys.argv[5] if len(sys.argv)>5 else .7)
out=tex*fator[...,None]
# um pouco mais de saturação, como no desenho
m=out.mean(2,keepdims=True); out=m+(out-m)*1.15
out=np.clip(out,0,255).astype(np.uint8)
img=Image.fromarray(out); img.save(previa)
g.visual.material.baseColorTexture=img
g.export(sai)
print('ok', tv.mean(0).round(1), rv.mean(0).round(1), out[py,px].mean(0).round(1))
