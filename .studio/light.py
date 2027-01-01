import os,glob,json,subprocess
from PIL import Image
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
U=ROOT+'/uploads/'; S=U+'s/'; os.makedirs(S,exist_ok=True); L=[]
skip=('sy-logo.webp','sy-logo-frame.webp')
for p in sorted(glob.glob(U+'*.*')):
    n=os.path.basename(p); b,e=os.path.splitext(n)
    if e.lower() in('.webp','.jpg','.jpeg','.png'):
        im=Image.open(p)
        if im.width<=760 or n in skip: continue
        o=S+b+'.webp'
        if not os.path.exists(o) or os.path.getmtime(o)<os.path.getmtime(p):
            im=im.convert('RGB').resize((720,round(720*im.height/im.width)),Image.LANCZOS); im.save(o,quality=74,method=6)
        if os.path.getsize(o)<os.path.getsize(p)*.8: L.append(n)
        else: os.remove(o)
    elif e=='.mp4':
        o=S+b+'.mp4'
        if not os.path.exists(o) or os.path.getmtime(o)<os.path.getmtime(p):
            subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-vf',"scale='min(1120,iw)':-2",'-c:v','libx264','-profile:v','high','-crf','26','-preset','slow','-pix_fmt','yuv420p','-movflags','+faststart','-c:a','copy',o],check=True)
        if os.path.getsize(o)<os.path.getsize(p)*.85: L.append(n)
        else: os.remove(o)
json.dump(L,open(ROOT+'/content/small.json','w'))
print(len(L),'small files',sum(os.path.getsize(x) for x in glob.glob(S+'*'))//1024,'KB'); print({os.path.basename(x):os.path.getsize(x)//1024 for x in glob.glob(S+'*.mp4')})
