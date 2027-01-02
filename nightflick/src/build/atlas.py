# junta as tiras th0..th3 no atlas 10x11 da galeria. uso: python3 src/build/atlas.py pasta_das_tiras
import sys
from PIL import Image
R=sys.argv[1];out=Image.new('RGBA',(1760,2288));k=0
for i in range(4):
    a=Image.open(f'{R}/th{i}.png').convert('RGBA')
    for x in range(a.width//176):
        out.paste(a.crop((x*176,0,x*176+176,208)),(k%10*176,k//10*208));k+=1
assert k==101,k
out.save('dist/capas/miniaturas.webp',quality=86,method=6)
