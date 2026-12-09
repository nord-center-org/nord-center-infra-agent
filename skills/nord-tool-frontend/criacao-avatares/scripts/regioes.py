# -*- coding: utf-8 -*-
import sys, numpy as np, trimesh
from PIL import Image, ImageDraw
ent, sai, previa = sys.argv[1:4]
s=trimesh.load(ent); g=list(s.geometry.values())[0]
H=1.85
v=g.vertices.copy(); y0=v[:,1].min(); v=(v-[0,y0,0])*(H/(v[:,1].max()-y0))
lg=v[(v[:,1]>.08*H)&(v[:,1]<.2*H)]; med=np.median(lg[:,0])
cx=(lg[lg[:,0]<med][:,0].mean()+lg[lg[:,0]>=med][:,0].mean())/2; v[:,0]-=cx
img=g.visual.material.baseColorTexture.convert('RGB'); W,Hh=img.size
tex=np.asarray(img).astype(float)
uv=g.visual.uv; f=v[:,1]/H
cent=v[g.faces].mean(1); fc=cent[:,1]/H; ax=np.abs(cent[:,0])
regioes={
 'jeans': (fc>=.085)&(fc<.275)&(ax<(.14 if True else .115)*H),
 'maos': (fc>=.29)&(fc<.37)&(ax>.112*H),
 'bota': (fc>=.022)&(fc<.088),
 'sola': fc<.022,
}
def mascara(sel):
    m=Image.new('L',(W,Hh),0); d=ImageDraw.Draw(m)
    for face in g.faces[sel]:
        pts=[(uv[i,0]*(W-1),(1-uv[i,1])*(Hh-1)) for i in face]
        d.polygon(pts,fill=255,outline=255)
    from PIL import ImageFilter
    return np.asarray(m.filter(ImageFilter.MaxFilter(5)))>0
lum=lambda a: a[...,0]*.299+a[...,1]*.587+a[...,2]*.114
out=tex.copy()
Lref={}
alvo={'sola':np.array([38,30,25.]),'bota':np.array([84,57,38.]),'jeans':np.array([58,84,118.])}
faixa={'sola':(.8,1.15),'bota':(.72,1.18),'jeans':(.8,1.2)}
for nome,sel in regioes.items():
    m=mascara(sel); px=tex[m]
    if not len(px): continue
    L=lum(px); Lm=np.median(L); Lref[nome]=Lm
    if nome in alvo:
        # cor fixa da bota/sola, mantendo as dobras (luminosidade relativa) com contraste reduzido
        lo,hi=faixa[nome]; rel=np.clip((L/max(Lm,1))**.6,lo,hi)
        out[m]=alvo[nome]*rel[:,None]
    else:
        base=np.median(px,0)
        dist=np.linalg.norm(px-base,axis=1)
        ruim=(dist>np.percentile(dist,80))|(L<Lm*.55)|(L>Lm*1.6)
        rel=np.clip(L/max(Lm,1),.75,1.2)
        novo=px.copy(); novo[ruim]=base*rel[ruim,None]
        out[m]=novo
    print(nome, int(m.sum()), np.median(px,0).round(0))
# Faixa onde a barra da calça encontra o cano da bota: decide pela cor original de cada pixel.
m=mascara((fc>=.06)&(fc<.14)); px=tex[m]; L=lum(px)
azul=(px[:,2]>px[:,0]+8)&(L>40)
relj=np.clip((L/Lref['jeans'])**.6,.8,1.2); relb=np.clip((L/Lref['bota'])**.6,.72,1.18)
novo=np.where(azul[:,None], alvo['jeans']*relj[:,None], alvo['bota']*relb[:,None])
out[m]=novo
print('transicao', int(m.sum()), azul.mean().round(2))
# Riscos claros que sobraram nas pernas, pés e mãos viram a cor da região.
def claros(a): return (a.min(1)>135)&((a.max(1)-a.min(1))<60)
for sel,cor in (((fc>=.11)&(fc<.28), alvo['jeans']), (fc<.11, alvo['bota']), ((fc>=.29)&(fc<.37)&(ax>.112*H), np.array([226,140,100.]))):
    m=mascara(sel); px=out[m]; c=claros(px); px[c]=cor; out[m]=px; print('claros', int(c.sum()))
out=np.clip(out,0,255).astype(np.uint8)
im=Image.fromarray(out); im.save(previa)
g.visual.material.baseColorTexture=im
g.export(sai)
