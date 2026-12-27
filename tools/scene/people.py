# Rig parts are modeled around their pivot and instanced in the viewer.
from streetscape import *
skin='efc7a5G';cloth='ebdfccP';jean='444e59P';hair='392a23';shoe='484039'
def shape(seq,c,n=10):
 rings([[(cos(tau*i/n)*w,y+sin(tau*i/n)*d,z) for i in range(n)]for z,w,d,y in seq],c,True)
for style in range(3):
 start()
 shape([(-.084,.157,.101,0),(.033,.17,.124,0),(.194,.147,.114,0),(.39,.192,.136,.017),(.492,.207,.119,.003),(.54,.123,.097,0),(.555,.071,.076,.013)],cloth)
 tube((0,0,.502),(0,.016,.64),.07,skin,.062)
 ball(0,.034,.695,.101,.114,.135,skin,12,8)
 ball(0,.137,.686,.02,.025,.023,skin,7,4)
 for side in [-1,1]:
  ball(side*.098,.017,.688,.017,.025,.03,skin,6,4)
  ball(side*.04,.138,.714,.011,.006,.005,hair,5,4)
 ball(0,-.025,.741,.115,.114,.127,hair if style!=2 else '9c6947',12,6)
 if style==1:
  ball(0,-.101,.635,.111,.072,.165,hair)
  ball(.015,-.132,.742,.075,.075,.066,hair)
  tube((.181,-.009,.453),(-.126,.119,.002),.017,'583b28',n=5)
  box(-.184,.051,.042,.097,.208,.16,'805231',.03)
 if style==0:
  ball(0,.021,.793,.114,.136,.08,'263541')
  ball(0,.133,.771,.113,.103,.016,'263541')
  box(0,-.142,.298,.33,.164,.406,'394342',.073)
  box(0,-.219,.222,.268,.083,.182,'242b2b',.026)
  for a in [-1,1]:
   tube((a*.14,-.145,.387),(a*.17,.021,.533),.023,tire,n=7)
   tube((a*.17,.021,.533),(a*.161,.088,.121),.022,tire,n=7)
 if style==2:
  box(0,.152,.709,.17,.021,.039,'302c29',.008)
  ball(0,.053,.786,.108,.106,.08,'9c6947')
 finish('torso'+str(style))
start()
shape([(-.47,.068,.071,0),(-.404,.073,.076,0),(-.227,.083,.095,.006),(-.037,.094,.104,0),(.063,.087,.098,0)],'d3d4dcP',8)
finish('thigh')
start()
shape([(-.408,.055,.069,0),(-.319,.053,.063,-.01),(-.137,.073,.076,-.012),(.033,.067,.076,0)],'c8cbd2P',8)
ball(0,.056,-.409,.065,.138,.056,shoe,9,5);box(0,.065,-.444,.124,.25,.026,'d4c9b7',.012)
finish('shin')
start()
tube((0,0,0),(0,0,-.298),.06,skin,.045,n=8)
tube((0,0,-.005),(0,0,-.184),.078,cloth,.068,n=8)
ball(0,0,0,.078,.078,.073,cloth,8,5)
finish('arm')
start()
tube((0,0,.021),(0,0,-.244),.051,skin,.033,n=8)
ball(0,.007,-.264,.036,.047,.071,skin,7,5)
finish('forearm')
(out/'pedestrians.bin').write_bytes(data);(out/'pedestrians.json').write_text(json.dumps(library))
for ob in s.objects:ob.hide_render=False
bpy.ops.wm.save_as_mainfile(filepath=str((Path('../../workbench')/'Pedestrians.blend').resolve()),compress=True)
