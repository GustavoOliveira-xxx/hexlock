# Junta os tokens: tokens.webp (dez por linha, 240 px cada) e um arquivo grande por skin
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
import os
S='dist/capas';os.makedirs('dist/tokens-web',exist_ok=True);L=240;a=Image.new('RGBA',(L*10,L*11))
def um(i):
    im=Image.open(f'dist/tokens/{i:02d}.png').convert('RGBA');im.save(f'dist/tokens-web/{i:02d}.webp',quality=90,method=5);return i,im.resize((L,L),Image.LANCZOS)
with ThreadPoolExecutor(4) as e:
    for i,q in e.map(um,range(101)):a.paste(q,(i%10*L,i//10*L))
a.save(S+'/tokens.webp',quality=88,method=5)
print(os.path.getsize(S+'/tokens.webp')//1024,'KB;',sum(os.path.getsize('dist/tokens-web/'+f) for f in os.listdir('dist/tokens-web'))//1024,'KB')
