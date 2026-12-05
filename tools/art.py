from PIL import Image, ImageDraw
import random
from pathlib import Path
A=Path(__file__).resolve().parents[1]/'assets'; A.mkdir(exist_ok=True)
def tile(id,base,accent,shape):
 r=random.Random(id); im=Image.new('RGBA',(32,32),base);d=ImageDraw.Draw(im)
 for i in range(75):
  x,y=r.randrange(32),r.randrange(32); c=tuple(max(0,min(255,v+r.randrange(-13,14))) for v in base[:3]);d.point((x,y),fill=c)
 d.rectangle((0,0,31,31),outline='#101a20');d.line((1,1,30,1),fill='#344344')
 if shape=='road':
  for y in range(5,30,6):
   for x in range(2+(y%3),30,8):d.rectangle((x,y,x+5,y+3),fill=accent);d.line((x,y,x+4,y),fill='#8c8170')
 elif shape=='tree':
  for x,y in [(8,19),(20,13),(25,23)]:
   d.rectangle((x-1,y,x+1,y+7),fill='#68493b');d.polygon([(x,y-12),(x-7,y+3),(x+6,y+3)],fill='#162b2b');d.polygon([(x,y-11),(x-5,y),(x+4,y)],fill=accent);d.line((x,y-8,x-3,y-1),fill='#8b9370')
 elif shape=='rock':
  for x,y in [(5,21),(15,13),(25,23)]:d.polygon([(x-5,y+4),(x-4,y-4),(x+1,y-8),(x+6,y-2),(x+7,y+4)],fill='#23323b');d.polygon([(x-4,y-4),(x+1,y-8),(x+4,y-2),(x-3,y+1)],fill=accent);d.line((x+1,y-8,x+4,y-2),fill='#b2b0a1')
 elif shape=='water':
  for i in range(6):
   y=4+i*4;d.line([(2,y),(10,y),(14,y+1),(21,y+1),(25,y),(29,y)],fill=accent,width=1)
 elif shape=='grass':
  for i in range(12):
   x,y=r.randrange(3,29),r.randrange(5,28);d.line((x,y,x-2,y-3),fill='#6b805b');d.line((x,y,x+2,y-4),fill=accent);d.point((x,y-3),fill='#d4a674')
 elif shape=='house':
  d.rectangle((7,13,25,26),fill='#3a3b3b',outline='#0e151b');d.polygon([(4,14),(16,4),(28,14)],fill=accent,outline='#101a20');d.line((7,13,16,6,25,13),fill='#d4a674');d.rectangle((14,19,18,26),fill='#101a20');d.rectangle((9,17,11,20),fill='#e8b966');d.rectangle((21,17,23,20),fill='#e8b966')
 elif shape=='tower':
  d.rectangle((11,8,21,28),fill=accent,outline='#11191d');d.rectangle((7,4,25,11),fill='#4e585b',outline='#101a20');
  for x in [8,14,20]:d.rectangle((x,2,x+3,7),fill=accent)
  d.rectangle((15,15,17,20),fill='#11191d');d.line((12,12,12,26),fill='#c1a68b')
 elif shape=='fire':
  d.ellipse((4,20,28,30),fill='#302b26',outline='#777263');d.line((7,27,24,21),fill='#8a5c43',width=3);d.line((8,21,23,27),fill='#a46b43',width=3);d.polygon([(10,23),(8,15),(15,4),(16,13),(22,9),(24,18),(20,24)],fill='#a54f3b');d.polygon([(13,23),(12,17),(17,9),(18,17),(21,20),(18,24)],fill='#e8a24e');d.polygon([(15,23),(17,15),(19,23)],fill='#ffe1a0')
 elif shape=='grave':
  d.ellipse((3,22,29,30),fill='#30322e');d.rectangle((9,10,23,25),fill='#19252a');d.polygon([(9,25),(9,10),(13,5),(20,5),(24,10),(24,25)],fill=accent,outline='#12191f');d.line((12,10,12,22),fill='#c0b59b');d.line((16,10,16,20),fill='#303c40',width=2);d.line((13,14,20,14),fill='#303c40',width=2)
 elif shape=='obelisk':
  d.polygon([(6,26),(11,21),(12,7),(16,2),(21,7),(22,21),(27,26)],fill=accent,outline='#0c161b');d.polygon([(16,3),(16,23),(26,26),(21,21),(20,7)],fill='#303c40');d.line((15,9,15,20),fill='#e8a86a');d.rectangle((5,26,27,28),fill='#495254')
 elif shape=='erase':
  d.line((6,6,25,25),fill=accent,width=4);d.line((25,6,6,25),fill=accent,width=4)
 im.save(A/(id+'.png'))
colors={
 'void':('#132026','#293b40','none'),'road':('#343b3c','#615b51','road'),'camp':('#2e3737','#ecad6b','fire'),
 'cairn':('#343b3c','#81877b','grave'),'mire':('#213c38','#597d67','water'),'hamlet':('#303a34','#93684b','house'),'grove':('#233332','#526d51','tree'),'crossing':('#343b3c','#a37d59','tower'),'altar':('#353d39','#ae9a77','obelisk'),'ruins':('#303b40','#81847a','tower'),'thorn':('#2b3532','#98665f','tree'),'crypt':('#33343e','#858298','grave'),'beacon':('#313d3e','#d1ab6a','obelisk'),'ward':('#303c3d','#71928d','obelisk'),'market':('#363c38','#b38369','house'),'nest':('#363a36','#a39a76','grave'),'tower':('#313c40','#968e77','tower'),'field':('#23372e','#9ba56a','grass'),'rock':('#303b42','#7f8989','rock'),'wood':('#20332f','#5b795c','tree'),'canal':('#1c353d','#618f99','water'),'desert':('#5a4c40','#aa906a','grass'),'library':('#303742','#84799b','house'),'garden':('#2b3437','#a1b29d','grave'),'furnace':('#3f3430','#ae7750','fire'),'obelisk':('#29353c','#ab90a0','obelisk'),'erase':('#252c34','#d2a49b','erase')}
from PIL import ImageColor
for id,(b,a,s) in colors.items():tile(id,ImageColor.getrgb(b),a,s)
# Transparent 32px sprites: distinct silhouettes, poses and palettes.
units={'sentinel':('#adb8b5','#496b79','knight'),'stalker':('#c5ad7f','#65633d','rogue'),'medium':('#c2b9d1','#655179','mage'),'shade':('#737487','#34374b','ghost'),'bone':('#e2d3b0','#706957','skeleton'),'larva':('#a6b16b','#53653d','worm'),'beast':('#b47e65','#69463d','beast'),'wraith':('#a5b7c8','#4b667a','ghost'),'thornling':('#b99b6a','#645a3f','thorn'),'leech':('#cf8d91','#743c4c','worm'),'wing':('#b7b3d1','#615777','wing'),'keeper':('#e6bb7c','#65514b','knight'),'choir':('#e2c6d3','#784b68','choir'),'judge':('#e0d9ba','#777b75','mage'),'null':('#bd95cb','#463955','void'),'unknown':('#66747b','#303a40','ghost')}
for id,(light,dark,kind) in units.items():
 im=Image.new('RGBA',(32,32));d=ImageDraw.Draw(im);d.ellipse((5,26,27,30),fill=(0,0,0,90));outline='#11171d'
 if kind in ('knight','rogue','mage','skeleton'):
  d.polygon([(8,26),(9,14),(13,11),(19,11),(23,15),(24,26),(19,28),(16,25),(13,28)],fill=dark,outline=outline);d.rectangle((12,4,20,12),fill=light,outline=outline);d.rectangle((14,8,19,9),fill=outline);d.line((10,15,13,25),fill=light,width=2);d.rectangle((11,26,14,29),fill=dark,outline=outline);d.rectangle((19,26,22,29),fill=dark,outline=outline)
  if kind=='knight':d.polygon([(4,13),(10,12),(12,21),(7,25),(3,21)],fill=light,outline=outline);d.line((6,14,6,21),fill=dark,width=2);d.line((24,23,28,5),fill=light,width=2);d.line((22,20,29,22),fill='#dcb478',width=2)
  elif kind=='mage':d.line((26,8,25,28),fill='#a18b68',width=2);d.ellipse((23,3,29,9),fill=light,outline=dark);d.polygon([(10,8),(16,1),(22,8)],fill=dark,outline=light)
  elif kind=='rogue':d.polygon([(10,7),(16,2),(22,7),(20,13),(12,13)],fill=dark,outline=light);d.line((5,23,9,15),fill=light,width=2);d.line((24,23,28,15),fill=light,width=2)
  else:
   for y in [15,18,21]:d.line((13,y,20,y),fill=light)
 elif kind in ('worm','beast','thorn'):
  for x,y,w in [(7,21,5),(13,19,6),(20,17,7),(25,14,5)]:d.ellipse((x-w,y-w,x+w,y+w),fill=dark,outline=outline);d.arc((x-w+1,y-w+1,x+w-1,y+w-1),180,290,fill=light,width=2)
  for x in [9,16,22]:d.line((x,23,x-3,28),fill=light,width=2)
  d.point((26,13),fill='#ffce8b');d.point((28,14),fill='#ffce8b')
  if kind=='thorn':
   for x in [8,15,22]:d.polygon([(x-2,15),(x,4),(x+3,15)],fill=light,outline=outline)
 elif kind=='wing':
  d.polygon([(16,12),(3,3),(1,17),(8,15),(10,23),(16,20),(22,23),(24,15),(31,17),(29,3)],fill=dark,outline=outline);d.line((3,5,12,15,16,13,20,15,29,5),fill=light,width=2);d.ellipse((12,9,20,23),fill=light,outline=outline);d.point((14,13),fill=outline);d.point((18,13),fill=outline)
 else:
  d.polygon([(5,26),(8,11),(13,4),(20,3),(25,10),(28,26),(22,23),(19,28),(15,24),(10,28)],fill=dark,outline=outline);d.polygon([(9,17),(11,10),(16,5),(21,7),(24,16),(18,13),(14,14)],fill=light);d.rectangle((12,12,14,14),fill=outline);d.rectangle((19,12,21,14),fill=outline);d.line((16,15,16,19),fill=outline)
  if kind=='choir':
   for x in [8,16,24]:d.ellipse((x-4,9,x+4,17),fill=light,outline=dark);d.point((x,13),fill=outline)
  if kind=='void':d.ellipse((8,5,24,21),outline=light,width=2);d.rectangle((13,10,19,16),fill=outline);d.point((16,13),fill='#fff0c1')
 im.save(A/(id+'.png'))
# Wide original pixel-art camp panorama.
r=random.Random(404);im=Image.new('RGB',(480,180),'#182831');d=ImageDraw.Draw(im)
for y in range(180):
 t=y/180;d.line((0,y,479,y),fill=(int(15+25*t),int(24+25*t),int(34+18*t)))
d.ellipse((352,11,404,63),fill='#a6a59a');d.ellipse((364,5,409,52),fill='#263641')
for i in range(90):d.point((r.randrange(480),r.randrange(75)),fill=r.choice(['#61727a','#87908b','#d6c5a1']))
for base,col in [(104,'#263941'),(128,'#1b2c33'),(149,'#13242a')]:
 pts=[(0,180)]+[(x,base-r.randrange(3,33)) for x in range(0,500,18)]+[(480,180)];d.polygon(pts,fill=col)
for i in range(55):
 x=r.randrange(480);y=r.randrange(105,165);h=r.randrange(12,48);d.rectangle((x-1,y-h//2,x+1,y+4),fill='#1a2024');d.polygon([(x,y-h),(x-h//4,y),(x+h//4,y)],fill='#0e1e23')
d.polygon([(0,180),(480,180),(480,150),(400,139),(330,145),(280,136),(220,155),(0,160)],fill='#35403d')
for i in range(230):
 x=r.randrange(480);y=r.randrange(151,180);d.line((x,y,x+r.randrange(1,5),y),fill=r.choice(['#3e4c46','#4d5145','#263936']))
for x,y in [(290,130),(413,136)]:
 d.rectangle((x-28,y-27,x+27,y+11),fill='#333938',outline='#15232a');d.polygon([(x-35,y-26),(x,y-52),(x+34,y-26)],fill='#604c44',outline='#1a2729');d.line((x-28,y-28,x,y-48,x+27,y-28),fill='#887360',width=2);d.rectangle((x-6,y-7,x+5,y+11),fill='#18242a');d.rectangle((x-20,y-16,x-13,y-8),fill='#d3a66b')
for rad,col in [(37,'#4e4b3b'),(25,'#63523c'),(14,'#8a6142')]:d.ellipse((352-rad,157-rad//3,352+rad,157+rad//3),fill=col)
d.line((340,160,365,152),fill='#392c27',width=3);d.line((340,152,364,160),fill='#392c27',width=3);d.polygon([(344,156),(342,146),(351,126),(354,144),(361,136),(364,149),(359,157)],fill='#ad5b42');d.polygon([(348,156),(348,146),(354,136),(356,149),(359,154)],fill='#e9a65a');d.polygon([(351,155),(354,145),(356,155)],fill='#ffe0a2');im.save(A/'camp.png')
# Map needs a small camp tile distinct from panorama.
tile('camp-tile',ImageColor.getrgb('#2e3737'),'#ecad6b','fire')
