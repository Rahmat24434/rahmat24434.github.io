import sys
from PIL import Image
L=sys.argv[3:]; n=int(sys.argv[2]); I=[Image.open(f'/tmp/r_{x}.png').convert('RGB') for x in L]; w,h=820,492; c=Image.new('RGB',(n*(w+6),-(-len(I)//n)*(h+6)),(90,)*3)
for i,im in enumerate(I): c.paste(im.resize((w,h),3),((i%n)*(w+6),(i//n)*(h+6)))
c.save(sys.argv[1])
