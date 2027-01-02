import re as re_
src=open('/home/claude/city2/site/index.html').read()
def grab(a,b,s=src):
    i=s.index(a);return s[i:s.index(b,i)]
bridges=grab("const at=(a,b)","// ---------- small kit")+grab("class Kit{","  mesh(mat){")+"  mesh(slot){const m=new T.Mesh(dress(mergeGeometries(this.g),slot),paint);return m}\n}\n"+grab("const span=(a,b)","// ---------- scene ----------")
spires=grab("// spires and column","// surveyed surfaces");stadium=grab("// St James' Park: stands","// motorway cutting in finer ground")
portals=grab("const C=new Kit,O=new Kit;","{const g=mergeGeometries(D.decks")
portals=portals[:portals.rindex("}")]
rails=open('/home/claude/lowry/works.js').read()+open('/home/claude/lowry/stjames.js').read()+open('/home/claude/lowry/landmarks.js').read()+open('/home/claude/lowry/west.js').read()+open('/home/claude/lowry/centre.js').read();
spires=''.join(l+'\n' for l in spires.splitlines() if 'K.box(-278+i*8' not in l and 'K.box(-853.4,50' not in l)
bridges=bridges.replace("K.box(0,rl-1.4,0,L,1.4,12);for(const z of[-6,6])K.box(0,rl,z,L,1,.3);","K.box(23,rl-1.4,0,L-46,1.2,12);for(const z of[-6,6])K.box(23,rl-.2,z,L-46,1,.3);").replace("Math.abs(u)<L/2;u+=s*11){const[x,z]","Math.abs(u)<L/2-(s<0?40:0);u+=s*11){const[x,z]")
assert 'K.box(23' in bridges
def sub(a,b):
    global bridges
    assert a in bridges,a[:60];bridges=bridges.replace(a,b,1)
sub("const m=new T.Group;m.add(M.mesh(white));g.add(F.mesh(stone),m);g.userData.move=m;","""const m=new T.Group,Rm=new Kit,Rf=new Kit,Wm=new Kit,Wf=new Kit;/* swing road */Rm.box(0,d,0,86,.14,7.6);for(let u=-41;u<41;u+=7)Wm.box(u,d+.14,0,3,.05,.28);
  for(const s of[-1,1]){const w=L/2-43.5;Rf.box(s*(43.5+w/2),d,0,w+.6,.14,7.6);for(let u=45;u<L/2;u+=7)Wf.box(s*u,d+.14,0,3,.05,.28);const u=s*(L/2+26),q=ground(g.position.x+u*Math.cos(g.rotation.y),g.position.z-u*Math.sin(g.rotation.y)),y0=d+.07,y1=q+.37;Rf.beam(V(s*L/2,y0,0),V(u,y1,0),7.6,.16);for(let k=.12;k<.8;k+=.27)Wf.beam(V(s*L/2+(u-s*L/2)*k,y0+(y1-y0)*k+.1,0),V(s*L/2+(u-s*L/2)*(k+.11),y0+(y1-y0)*(k+.11)+.1,0),.28,.06)}
  m.add(M.mesh(white),Rm.mesh(11),Wm.mesh(33));g.add(F.mesh(stone),Rf.mesh(11),Wf.mesh(33),m);g.userData.move=m;""")
sub("g.position.set(0,0,0);","g.position.set(-.6,0,0);g.rotation.y=-Math.atan2(1,.5864);")
sub("ground(u*c,-u*s)","ground(u*c-.6,-u*s)")
sub("if(h<t-1.5)for(const z of[-6.5,6.5])","if(h<t-1.5)for(const z of[-6.5,6.5])if(free(u*c+z*s-.6,z*c-u*s,1.1,t))")
sub("function high(ground){","function high(ground){const spare=(g,u)=>{for(const d of[0,6,-6,9,-9,12,-12,15,-15,18])if([-3,0,3].every(a=>[-8,-4,0,4,8].every(z=>free(g.position.x+(u+d+a)*Math.cos(g.rotation.y)+z*Math.sin(g.rotation.y),g.position.z-(u+d+a)*Math.sin(g.rotation.y)+z*Math.cos(g.rotation.y),.4,24))))return u+d;return u};")
sub("St.taper(u,-6,0,6,16,rd+5,.86)","St.taper(k==-3||k==3?spare(g,u):u,-6,0,6,16,rd+5,.86)")
sub("if(t>gd(u)+3)K.box(","if(t>gd(u)+3&&(p.includes(u)||[-3.5,0,3.5].every(z=>free(g.position.x+u*Math.cos(g.rotation.y)+z*Math.sin(g.rotation.y),g.position.z-u*Math.sin(g.rotation.y)+z*Math.cos(g.rotation.y),1.5,t))))K.box(")


sub("if(h<rl-2)St.box(u,h-3,0,2,rl-1.4-h+3,11)}","if(h<rl-2){if(h<rd-2)St.box(u,h-3,0,2,rd-.9-h+3,11);for(const z of[-5.2,5.2])St.box(u,Math.min(h,rd)-1,z,2,rl-1.4-Math.min(h,rd)+1,1.3)}}")

tags=grab("const tags=[","].map(([n,x,y,z])");views=grab("const views={","let fly=null;")
views=views.replace("'On the deck':[V(-62,35,-112),V(10,37,18)]","'On the deck':[V(-66,35,-112),V(10,37,18)]").replace("'Central Motorway':[V(20,72,-590),V(-36,33,-752)]","'Central Motorway':[V(20,74,-655),V(-34,32,-785)],'In the pit':[V(-38.5,37.5,-712),V(-37.6,33.6,-752)],'Castle and viaduct':[V(-208,56,-8),V(-272,29,-108)],'Stephenson Building':[V(-722,72,-1478),V(-610,61,-1522)],'Medical School':[V(-1030,92,-1640),V(-985,64,-1520)],'The Boulevard':[V(-1112,66,18),V(-1084,40,-130)],'Library ramp':[V(-392,64,-1366),V(-366,53,-1436)],'Claremont Tower':[V(-462,74,-1352),V(-532,64,-1408)],'Hadrian Bridge':[V(-383,60,-1408),V(-396,53,-1466)],'Royal Grammar School':[V(-22,72,-1672),V(-88,52,-1687)],'Jesmond Parish Church':[V(18,66,-1640),V(-30,54,-1597)],'Jesmond Road interchange':[V(20,105,-1440),V(-95,45,-1530)],'Keelmen’s Hospital':[V(296,44,-322),V(251,26,-378)],'Holy Jesus Hospital':[V(-122,50,-346),V(-95,26,-396)],'Jesmond Old Cemetery':[V(364,62,-1806),V(394,44,-1782)],'Jesmond terraces':[V(255,78,-1590),V(195,46,-1560)],'St Thomas’ Crescent':[V(-740,95,-1080),V(-740,55,-1005)],'Laing Art Gallery':[V(-146,72,-694),V(-205,57,-768)],'St Dominic’s':[V(478,62,-768),V(520,44,-700)],'Gateshead Stadium Metro':[V(1180,62,1112),V(1130,39,1140)],'Castle Leazes':[V(-1318,150,-1290),V(-1462,82,-1420)],'King Edward Bridge':[V(-470,64,520),V(-590,26,600)],'Jesmond Metro':[V(40,62,-1610),V(24,49,-1658)],'Osborne Road crossroads':[V(150,95,-1590),V(92,45,-1640)],'Between the decks':[V(-118,54,-1566),V(-146,49,-1542)],'The Pearl':[V(-392,90,-648),V(-342,54,-728)],'The Response':[V(-452,53,-1198),V(-429,48,-1181)],'Students’ Union':[V(-497,62,-1176),V(-530,49,-1214)],'Robinson Library':[V(-430,84,-1392),V(-345,54,-1462)],'Devonshire Building':[V(-388,72,-1408),V(-472,62,-1466)],'Motorway junction':[V(-250,130,-1520),V(-400,48,-1690)],'Jesmond':[V(160,140,-1380),V(60,40,-1640)],'On the platform':[V(-690,37.5,-49),V(-800,35,14)],'Metro tunnel':[V(334,37,-650),V(277,27,-640)],'Red Barns Tunnel':[V(500,46,-772),V(430,32,-737)],'New Bridge Street cutting':[V(39,41,-872),V(24,30,-800)],'Monument Metro':[V(-437,63,-677),V(-456,39,-640)],\"Inside St James' Park\":[V(-945,78,-812),V(-1035,76,-850)],'The Glasshouse':[V(95,62,-95),V(262,32,28)],'Baltic':[V(395,40,-262),V(520,20,-148)],'Forth Street':[V(-712,46,84),V(-632,31,0)],'Dunston Staiths':[V(-1690,58,980),V(-1800,4,1112)],'Under the Staiths':[V(-1770,7,1172),V(-1880,6,1112)],'Eldon Square':[V(-705,120,-985),V(-600,52,-835)],'Royal Victoria Infirmary':[V(-868,84,-1108),V(-862,64,-1205)],'Leazes Park':[V(-1085,120,-985),V(-1085,58,-1150)],'Railway palisades':[V(-555,46,860),V(-535,34,790)],'Leazes Park gates':[V(-902,66,-1192),V(-925,60,-1163)],'Bewick Court':[V(-196,100,-968),V(-268,74,-833)],'Hancock Museum':[V(-424,62,-1272),V(-448,55,-1352)],'Claremont Buildings':[V(-411,64,-1274),V(-451,52,-1273)],'The Arches and Old Quad':[V(-548,70,-1238),V(-590,56,-1281)],'Newcastle University':[V(-482,135,-1330),V(-600,54,-1235)],'Northumbria University':[V(-232,128,-1105),V(-128,48,-1186)],'St James Metro and STACK':[V(-868,98,-618),V(-938,49,-692)],'The Haymarket':[V(-601,98,-1114),V(-487,60,-1101)],'Haymarket bus station':[V(-634,84,-985),V(-560,46,-966)],'Chinatown arch':[V(-887.5,49.8,-639),V(-870.5,53.2,-616.5)],'Gateshead Interchange':[V(15,96,775),V(100,54,690)],'The Arena':[V(-1235,72,560),V(-1105,28,452)],'Redheugh roundabout':[V(-500,120,1110),V(-645,30,945)],'Station front':[V(-765,41,-129),V(-712,41,-117)],'Grey Street':[V(-398,47,-470),V(-409,46,-545)],'Dean Street':[V(-241,25,-229),V(-262,29,-300)],'Railway arches':[V(-344,38,-140),V(-300,28,-98)],'Manors Metro':[V(30,54,-700),V(80,34,-667)],'Manors station':[V(66,78,-436),V(22,34,-532)],'Motorway walkway':[V(-52,56,-600),V(-72,33,-500)],'Castle precinct':[V(-172,82,-10),V(-262,26,-98)],'Pilgrim Street roundabout':[V(-88,92,-262),V(-170,26,-398)],'Ouseburn gorge':[V(962,17,-692),V(892,21,-860)],'Dean Street arch':[V(-262,60,-262),V(-229,20,-168)],'Town wall':[V(-985,76,-478),V(-918,52,-500)]")
_b="for(const z of[-6,6])K.box(23,rl-.2,z,L-46,1,.3);"
assert _b in bridges;bridges=bridges.replace(_b,"K.box(23,rl-.2,-6,L-46,1,.3);K.box(4,rl-.2,6,L-84,1,.3);")  # the bridge wall stops where the line west peels off
tags=tags.replace("['Castle Keep',-278,62,-91]","['Castle Keep',-278,60,-95],['Stephenson Building',-600,86,-1525],['Medical School',-985,100,-1505],['The Pearl',-347,80,-728],['Keelmen’s Hospital',254,42,-369],['Holy Jesus Hospital',-92,40,-397],['Laing Art Gallery',-199,75,-758],['Gateshead Stadium Metro',1121,52,1138],['Castle Leazes',-1450,108,-1420],['Osborne Road',93,50,-1685],['Royal Grammar School',-90,72,-1688],['Jesmond Parish Church',-19,78,-1598],['Jesmond Road interchange',-85,60,-1505],['The Response',-429,54,-1181],['Robinson Library',-330,78,-1458],['Devonshire Building',-482,90,-1463],['The Boulevard',-1080,58,-190],['Claremont Tower',-545,102,-1391],['Hadrian Bridge',-393,65,-1466],['Ridley Buildings',-740,90,-1530],['Exhibition Park',-690,72,-1650],['Black Gate',-305,48,-152],['Trinity Square',226,92,532],['The Central',96,44,280],['Trinity Steps',314,54,565],['Old Town Hall',130,56,400],['St Mary’s Gateshead',110,46,98],['The Guildhall',-108,27,-54],['Bessie Surtees House',-143,24,-74],['Law Courts',170,37,-212],['Malmaison',362,40,-305],['Leazes Terrace',-950,83,-960],['Central Exchange',-462,84,-575],['Collingwood Buildings',-516,64,-202],['Milburn House',-241,47,-187],['30 Grainger Street',-612.6,70,-291.6],['By the River Brew Co',12,11,77],['Centre for Life',-941,64,-32],['Leazes Moor',-1390,82,-1430],['Helix',-1206,86,-560],['Arthur’s Hill',-1930,92,-1010],['Discovery Museum',-1198,68,-150],['St Mary’s Cathedral',-855,109,-128],['HMS Calliope',300,18,-74],['St George’s Reserve Centre',73,62,-1374],['Moot Hall',-208,46,-90],['Town wall',-930,62,-484],['Theatre Royal',-398,66,-527],['Manors Metro',80,46,-667],['Hadrian’s Tower',-1016,133,-370],['Bank House',-245,82,-468],['Manors station',24,44,-524],['Dunston Staiths',-1740,26,1107],['The Arena',-1087,54,458],['Haymarket Metro',-501,67,-1058],['War memorial',-501.5,73,-1089.7],['St Thomas the Martyr',-455,88,-1135.5],['Eldon Square',-585,77,-808],['St James Metro',-945,64,-700],['Leazes Park',-1085,84,-1165],['Royal Victoria Infirmary',-863,90,-1206],['Great North Children’s Hospital',-757,86,-1298],['Fenwick',-408,69,-782],['Monument Mall',-463,75,-692],['Marks and Spencer',-452,66,-905],['Bewick Court',-271,114,-833],['Hancock Museum',-452,76,-1374],['Claremont Buildings',-451,69,-1270],['The Arches',-580.5,76,-1270],['Northern Stage',-512,66,-1262],['Marjorie Robinson Library',-243,70,-1356],['STACK',-948,61,-664],['Newcastle Students’ Union',-567.3,85,-1220.8],['Northumbria Students’ Union',-98,62,-1178],['Chinatown arch',-870.5,63,-616.5],['Gateshead Interchange',105,68,690]")
trains=open('/home/claude/lowry/trains.js').read()
metro=open('/home/claude/lowry/metro.js').read()+open('/home/claude/lowry/buses.js').read().replace('/*BUS*/',open('/home/claude/lowry/bus.json').read())+'\n'+open('/home/claude/lowry/streets.js').read().replace('/*STREETS*/',open('/home/claude/lowry/streets.json').read())
label=grab("const fits=[];","// views\n")
_a="const ok=q.z<1&&";assert label.count(_a)==1
label=label.replace("fits.length=0;","fits.length=0;const low=cam.position.y-ground2(cam.position.x,cam.position.z)<30;").replace(_a,"const ok=q.z<1&&!(low&&p.distanceTo(cam.position)>420)&&")
page='''<!DOCTYPE html>
<html lang="en-GB"><head><meta charset="utf-8"><title>Newcastle city model</title>
<meta name="claude:search" content="An interactive 3D model of Newcastle and Gateshead city centre drawn like a mill-town painting: off-white light, sooty brick, wobbly pencil lines, smoking chimneys, matchstick people in the pedestrian streets and boxy black cars driving on the left. Drag to look round, jump between landmarks and seven Tyne bridges, tilt and swing the moving bridges, watch trains cross the arched viaduct past the Castle Keep, and switch to evening.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Overpass:wght@400;600;800&display=swap">
<style>
:root{--ink:#29292b;--panel:#f8f5ecf2;--line:#29292b33;--go:#8f4238;--bg:#e9e5da}
:root.night{--ink:#efe9da;--panel:#2b3038f2;--line:#efe9da40;--go:#d9b368;--bg:#4a515c}
*{box-sizing:border-box;min-width:0}html,body{height:100%}
body{margin:0;overflow:hidden;background:var(--bg);color:var(--ink);font:16px/1.45 Overpass,"Trebuchet MS",sans-serif}
#v,#v canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
header{position:absolute;left:12px;top:12px;pointer-events:none;max-width:86vw;background:var(--panel);padding:12px 16px 8px;border-radius:4px}
h1{margin:0;font-size:clamp(20px,2.6vw,30px);line-height:1.05;font-weight:800}header p{margin:4px 0 0;font-size:15px}
#stn{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}#stn[hidden]{display:none}#tags span{position:absolute;left:0;top:0;padding:3px 8px 1px;border-radius:3px;background:var(--panel);font-size:14px;font-weight:600;white-space:nowrap;pointer-events:none}
#mtags span{position:absolute;left:0;top:0;white-space:nowrap;pointer-events:none;font-size:15px;font-weight:700;color:#29292b}.stn{display:flex;gap:6px;align-items:center;padding:3px 9px 1px 1px;border-radius:14px;background:#f8f5ec;border:2px solid #29292b}.stn i{width:15px;height:15px;margin:-2px 0 0 3px;border-radius:50%;border:4px solid #29292b;background:#fff}.end{padding:2px 8px 0;border-radius:3px;background:#29292b;color:#f8f5ec!important;font-size:13px!important}[hidden]{display:none!important}
#btags>*{position:absolute;left:0;top:0;font-family:inherit;color:#29292b}.gate{min-height:0;padding:5px 9px 4px;border:1px solid #a39c8f;border-radius:4px;background:#f8f5ec;color:#29292b!important;text-align:left;font-size:13px;line-height:1.3;font-weight:600;white-space:nowrap}.gate:hover{border-color:#29292b}.gate[aria-pressed=true]{background:#fff!important;border:2px solid #29292b!important}.gate b{display:flex;gap:6px;align-items:center;font-size:13px}.gate b u{display:inline-flex;gap:2px}.gate b s{width:9px;height:9px;border-radius:50%}.gate div{display:none;font-weight:500;margin-top:2px}.gate.open div{display:block}.gate em{font-style:normal;font-weight:700;padding:0 4px;border-radius:3px;margin-right:5px}.gate p{margin:2px 0}.hub.hub.main{display:inline-flex;gap:6px;align-items:center;background:#29292b;color:#f6d873!important;border-color:#29292b;font-size:13px;font-weight:700;padding:5px 9px;white-space:nowrap}.hub.main svg{width:15px;height:15px;flex:none}.hub{padding:2px 8px 0;border-radius:12px;border:1.5px solid #7d766b;background:#f8f5ec;font-size:13px;font-weight:700;white-space:nowrap;pointer-events:none}#bkey{padding:8px 12px 6px;border-radius:4px;background:var(--panel);font-size:14px}#key{display:flex;gap:14px;padding:8px 12px 6px;border-radius:4px;background:var(--panel);font-size:14px;font-weight:600}#key i{display:inline-block;width:22px;height:7px;margin-right:6px;vertical-align:2px;border:1px solid #29292b}#key .d{background:repeating-linear-gradient(90deg,#29292b 0 6px,#f8f5ec 6px 9px)}#look b{color:var(--go)}
footer{position:absolute;left:0;right:0;bottom:0;padding:10px 12px 12px;display:flex;flex-wrap:wrap;gap:8px 16px;align-items:end;justify-content:space-between;pointer-events:none}footer>*{pointer-events:auto}
.r{display:flex;gap:6px;overflow-x:auto;max-width:100%}
button{flex:none;min-height:44px;padding:4px 13px 0;border:1px solid var(--line);border-radius:4px;background:var(--panel);color:inherit;font:600 15px Overpass,"Trebuchet MS",sans-serif;cursor:pointer}
button:hover{border-color:currentColor}button:focus-visible{outline:3px solid var(--go);outline-offset:-3px}
button[aria-pressed=true]{background:var(--go);border-color:var(--go);color:#fff}.night button[aria-pressed=true]{color:#22252b}
details{font-size:14px;max-width:560px;padding:8px 12px 6px;border-radius:4px;background:var(--panel)}summary{cursor:pointer;min-height:24px}details p{margin:6px 0}a{color:inherit}
#msg{position:absolute;inset:0;display:grid;place-content:center;text-align:center;padding:24px;font-weight:600;pointer-events:none}
#bare{position:sticky;left:0;z-index:1}
body.bare header,body.bare footer,body.bare #tags,body.bare #mtags,body.bare #btags{display:none!important}#back{position:absolute;right:12px;bottom:12px;z-index:5;opacity:.72}#back:hover,#back:focus-visible{opacity:1}
@media(max-width:600px){header p{font-size:14px}button{font-size:14px;padding-inline:10px}}
</style></head><body><div id="v"></div><div id="tags"></div><div id="mtags" hidden></div><div id="btags" hidden></div>
<header><h1>Newcastle and Gateshead</h1><p>Drag to turn, scroll or pinch to zoom.</p></header>
<button id="back" hidden>Show menus</button>
<p id="msg" role="status">Drawing the city…</p>
<footer><div class="r" id="views"><button id="bare">Hide menus</button></div>
<div class="r"><button id="metro" aria-pressed="false">Metro map</button><button id="bus" aria-pressed="false">Bus map</button><button id="stname" aria-pressed="false">Street names</button><button id="tilt" aria-pressed="false">Tilt Millennium</button><button id="swing" aria-pressed="false">Open Swing Bridge</button><button id="night" aria-pressed="false">Evening</button><button id="life" aria-pressed="true">Traffic and trains</button><button id="names" aria-pressed="true">Names</button></div>
<div id="bkey" hidden>Buses that share a road share a line. Tap a label to pick out its routes.</div>
<div id="key" hidden><span><i style="background:#2f9e5c"></i>Green line</span><span><i style="background:#f2b41b"></i>Yellow line</span><span><i class="d"></i>Underground</span></div>
<details><summary>© OpenStreetMap contributors, © Environment Agency</summary>
<p>Building outlines and streets are traced from <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>. Ground, roof, bridge deck and tree heights come from the Environment Agency 1m laser survey (Open Government Licence), flown in 2017 and 2021. Listed buildings come from the National Heritage List for England (Historic England, Open Government Licence); other wall styles are typical patterns chosen by district and size, not copies. The Castle Leazes student village is still being built: it is shown finished, following the university&rsquo;s published site plan and views, with the height of each wing judged by eye. Buildings put up since then, such as Hadrian&rsquo;s Tower and Bank House, are drawn from the map with approximate heights.</p>
<p>Roof shapes come from the survey. Roof colours, the footbridges and several landmarks were checked against aerial photographs (Esri World Imagery and its suppliers), and Central Station, St James&rsquo; Park and Manors Metro against photographs on <a href="https://www.geograph.org.uk">Geograph</a>. No photographs are used in the model itself.</p>
<p>The bus map groups about 100 local services into the roads they share. Routes and stops were read from <a href="https://bustimes.org/localities/newcastle-upon-tyne">bustimes.org</a> in December 2026 and joined up along the nearest streets, so some one-way loops are simplified. Coaches, school and match-day buses are left out. Check times with the bus company before you travel.</p>
<p>The Metro map follows the tunnels as OpenStreetMap shows them. Dean Street is drawn house by house, guided by photographs but not an exact record of each one, and streets that are now buses only are joined up again. The ground washes show what the map says each patch of land is used for: town, waste ground, or yards and car parks.</p>
<p>The match-day crowd at St James&rsquo; Park, wall colours, windows, chimneys, people, parked cars, traffic, trains and the exact spots of pedestrian crossings are invented, in the spirit of L. S. Lowry.</p></details></footer>
<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/"}}</script>
<script type="module">
import * as T from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {Line2} from 'three/addons/lines/Line2.js';
import {LineGeometry} from 'three/addons/lines/LineGeometry.js';
import {LineMaterial} from 'three/addons/lines/LineMaterial.js';
const $=i=>document.getElementById(i),V=(x,y,z)=>new T.Vector3(x,y,z),still=matchMedia('(prefers-reduced-motion:reduce)').matches,touch=matchMedia('(pointer:coarse)').matches;

// ---------- paint box: one colour per material, by day and in the evening ----------
// 0 stone, brick, dark brick, render, concrete | 5 roofs: slate, pantile, dark slate, pale flat, grey flat | 10 ground, road, grass, paving, rail, water |
// 16 bridge green, granite, bridge road, tree, trunk, viaduct | 22 window, shopfront | 24 ink, sky top, sky bottom, people, smoke | 29 lit window, 30 car black, 31 car maroon, 32 bus yellow, 33 cream, 34 pond, 35 glass
const hex=s=>s.trim().split(/\\s+/).map(h=>{const v=parseInt(h.slice(1),16);return V(v>>16&255,v>>8&255,v&255).divideScalar(255)});
const DAY=hex('#c6ab78 #a4584a #7b5650 #dcd6c8 #aaaca5 #5f646a #85503f #42464b #c3bfb2 #8f918d #ece8dc #cbc7bb #97a283 #f3efe4 #a99d8c #bcc6c4 #3d6f5b #cfc4ab #c6c2b6 #7c8a6c #5a4a40 #b3a690 #3c4148 #66706f #29292b #dcddd8 #f3efe5 #232326 #d6d3c9 #3c4148 #26272a #6b332e #c79a3e #e2dccb #a9b8b8 #b9c4c4 #000000 #000000 #86ad9b #cbb68c #b9a47d #a08d70 #9a4f42 #a9aaa3 #e3dccb #8a7056 #857b6b #4b5058 #7f98a6 #b5b2a6 #dad6ca #46515e #ebe8df #574c3e #a3afb5 #8a5a48 #aeb4ad #d9d2bf #a0684f #c4ccd1 #6f94a1 #3f659b #b23c2c #86634f #8c5144 #868e94 #c4b291 #3d434e #a3604c #23262a #969b98 #3f5a4c #6b5a49 #b0705c #97502f #59332c #d3a42f #3c80b4 #6f9c96 #bfa27a #e6e0cf #b98a72 #80493c');
const EVE=hex('#7d7260 #6e4540 #56444a #8a8880 #6c717a #3c434e #5b4040 #2e343e #7a7e84 #5a616b #747b85 #565d68 #56665f #8b9097 #5a5a5e #55626e #2f5b50 #857f74 #575e68 #4b5b54 #37333a #706c6c #2b313b #c98f4a #15171c #3b4452 #7d7f86 #15161a #8f949c #f0c874 #17181c #4c2a2e #a98238 #a7a49b #4f5f6b #6d7a84 #000000 #000000 #4e6e68 #837762 #756a58 #645b4f #6a413d #666c74 #8b8a86 #5d5048 #4d4b4c #2f3440 #3f4e5c #6d6f72 #85868a #262e3a #8f9094 #39322c #5a6670 #54403d #60666a #83807e #5c4440 #6a747e #b58f52 #2c4568 #7c3029 #56423f #5c3d3a #4a535e #7c7263 #20252f #6a4442 #14171b #5c6468 #26382f #3d352d #6e4a42 #643a2a #3a2422 #8f7230 #2b5678 #46685f #7a6a55 #8f8d88 #765a50 #553530');
const pal={value:DAY},clock={value:0};
const VS=`in float slot,seed;in vec2 cell,cnt;
#ifdef USE_INSTANCING
in float tone;
#endif
uniform float clock;flat out float vs,vh;out float vz;out vec2 vc;flat out vec2 vn;out vec3 w,nn;
void main(){vs=slot;vh=seed;vc=cell;vn=cnt;vec3 q=position;nn=mat3(modelMatrix)*normal;
#ifdef USE_INSTANCING
if(slot>39.5)vs=tone;
#ifdef PUFF
float p=fract(clock*.055+tone);vs=28.;q*=.45+2.7*p;q+=vec3(p*9.+p*p*15.,p*13.,-p*6.);if(p>.93)q*=0.;
#endif
#ifdef WALK
float a=clock*.35+tone*3.+instanceMatrix[3].x;q.z+=1.7*sin(a);q.y+=.07*abs(sin(a*9.));q.x+=.18*sin(a*9.)*step(q.y,1.)*sign(q.x);
#endif
nn=mat3(modelMatrix)*mat3(instanceMatrix)*normal;vec4 W=modelMatrix*instanceMatrix*vec4(q,1.);
#else
vec4 W=modelMatrix*vec4(q,1.);
#endif
w=W.xyz;W=viewMatrix*W;vz=-W.z;gl_Position=projectionMatrix*W;}`;
const FS=`precision highp float;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;
uniform vec3 pal[83];uniform vec4 st[3];uniform sampler2D ground,ground2,ground3;uniform float look;uniform vec4 box,cutr[12];flat in float vs,vh;in float vz;in vec2 vc;flat in vec2 vn;in vec3 w,nn;
float h2(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
float vn_(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){int s=int(vs+.5);
#ifdef EDGE
float ins=-9.;for(int i=0;i<12;i++){vec2 e=min(w.xz-cutr[i].xy,cutr[i].zw-w.xz);ins=max(ins,min(e.x,e.y));}if(ins<0.||(s==15&&vn.x<.5&&abs(nn.y)>.5&&ins<.3))discard;
#endif
bool cut=s==36,bank=s==37;if(cut||bank)s=10;vec3 c=pal[s];float a=1.;vec2 sp0=vec2(w.x*.82+w.z*.57,w.z*.82-w.x*.57);
vec3 n=normalize(nn);if(s!=10&&!gl_FrontFacing)n=-n;float up=abs(n.y);
#if KIND<2
if(s==10){
#ifdef EDGE
for(int i=0;i<3;i++){vec2 q=w.xz-st[i].xy;float t=dot(q,st[i].zw);if(t>-.1&&t<9.&&abs(dot(q,vec2(-st[i].w,st[i].z)))<2.)discard;}
#endif
vec2 uv=(w.xz-box.xy)/box.zw;vec3 t1=texture(ground,uv).rgb,t2=texture(ground2,uv).rgb,gw=max(fwidth(t1)*.8,vec3(.02)),g=smoothstep(.5-gw,.5+gw,t1);vec2 hw=max(fwidth(t2.rg)*.8,vec2(.02)),h=smoothstep(.5-hw,.5+hw,t2.rg);float pond=smoothstep(.55,.65,min(t1.g,t1.b)),near=1.-smoothstep(120.,480.,vz);
 c=mix(mix(pal[10],pal[12],g.g),pal[13],g.b);
 if(look>.5){vec3 t3=texture(ground3,uv).rgb;vec3 zw=max(fwidth(t3)*.9,vec3(.03)),z=smoothstep(.5-zw,.5+zw,t3);float open=(1.-g.g)*(1.-g.b),far=1.-smoothstep(260.,1100.,vz),mid=1.-smoothstep(120.,520.,vz),n1=vn_(w.xz*.028),n2=vn_(w.xz*.11+7.);
 // watercolour: town, waste ground, yards and car parks each get their own wash, darker where it dries at the edge
 if(look<1.5){vec3 b=mix(pal[10],vec3(.86,.77,.6)*dot(pal[10],vec3(.36)),.22+.5*n1);b=mix(b,mix(pal[0],pal[10],.36+.22*n2),z.r*.85);b=mix(b,mix(pal[12],pal[0],.28+.4*n2)*.98,z.g*.9);b=mix(b,mix(pal[43],pal[14],.3+.4*n1),z.b*.85);
  vec3 rim=smoothstep(.5,.56,t3)*(1.-smoothstep(.58,.8,t3));b*=1.-.2*max(rim.x,max(rim.y,rim.z));b*=.92+.15*n2;
  float tuft=step(.80,h2(floor(w.xz/3.4)))*step(length(fract(w.xz/3.4)-.5-.2*(h2(floor(w.xz/3.4)+3.)-.5)),.16);b=mix(b,pal[19],tuft*z.g*mid*.6);c=mix(c,b,open);}
 // pencil: hatching that changes direction with the use of the ground
 else if(look<2.5){float jit=.5*(vn_(w.xz*.16)-.5);vec2 d1=vec2(w.x*.8+w.z*.6,w.x*.6-w.z*.8);float l1=abs(fract(d1.x/2.3+jit)-.5),l2=abs(fract(d1.y/2.3+jit)-.5),brk=step(.32,vn_(vec2(d1.y*.13,floor(d1.x/2.3+jit)*7.3))),br2=step(.32,vn_(vec2(d1.x*.13,floor(d1.y/2.3+jit)*5.1)));
  float h=smoothstep(.4,.47,l1)*brk,k=smoothstep(.4,.47,l2)*br2;vec2 cl=floor(w.xz/5.),fr=fract(w.xz/5.)-.5;float a=6.28*h2(cl),fl=step(.5,h2(cl+9.))*step(abs(dot(fr,vec2(cos(a),sin(a)))),.035)*step(abs(dot(fr,vec2(-sin(a),cos(a)))),.24);
  float tone=mix(.11*n1,.17,max(z.r,z.b));vec3 b=mix(pal[10],pal[21],tone);float ink=max(max(z.r*h*.42,z.b*max(h,k)*.42),max(z.g*max(fl,h*.25),(1.-max(z.r,max(z.g,z.b)))*fl*.55));b=mix(b,pal[24],ink*.8*far);b=mix(b,pal[24],(z.r*.12+z.b*.16+z.g*.07+.02)*(1.-far));c=mix(c,b,open);}
 // contours: a line for every metre, heavier every five, over a tint that warms with height
 else{float hy=clamp(w.y/62.,0.,1.);vec3 b=mix(mix(mix(pal[15],pal[12],.45),mix(pal[10],pal[21],.12),smoothstep(0.,.42,hy)),mix(pal[0],pal[10],.2),smoothstep(.42,1.,hy));float q=w.y,fq=max(fwidth(q),.002),ln=1.-smoothstep(.6,1.5,abs(fract(q-.5)-.5)/fq),Q=w.y/5.,fQ=max(fwidth(Q),.0005),LN=1.-smoothstep(.9,2.,abs(fract(Q-.5)-.5)/fQ);ln*=smoothstep(.003,.009,fq);LN*=smoothstep(.0006,.0018,fQ);b=mix(b,pal[31],max(ln*.5*(1.-smoothstep(.12,.45,fq)),LN*.8*(1.-smoothstep(.15,.5,fQ))));c=mix(c,b,open*.9+g.g*.0);c=mix(c,pal[19],g.g*max(ln*.3*(1.-smoothstep(.12,.45,fq)),LN*.5));}}
 // pavements along every street
 float pv=smoothstep(.17,.2,t1.r)*(1.-g.g);vec2 pf=abs(fract(sp0*vec2(.7,.7))-.5);c=mix(c,mix(pal[13],pal[21],.3)*(1.-.12*near*max(smoothstep(.45,.49,pf.x),smoothstep(.45,.49,pf.y))),pv*.9);
 // stone setts, then ballast beside the tracks
 vec2 sp=vec2(w.x*.82+w.z*.57,w.z*.82-w.x*.57)/vec2(2.6,1.5);sp.x+=.5*step(1.,mod(sp.y,2.));vec2 sf=abs(fract(sp)-.5);float jt=max(smoothstep(.44,.48,sf.x),smoothstep(.41,.46,sf.y));
 vec3 st=mix(pal[21],pal[10],.34)*(.95+.09*h2(floor(sp)));st=mix(st,pal[24],.2*jt*near);c=mix(c,st,h.y);c=mix(c,pal[14]*(.93+.13*h2(floor(w.xz*1.4))),h.x*(1.-pond));
 c=mix(c,pal[11],g.r);c=mix(c,pal[34],pond);
 float k=abs(t1.r-.5)/max(fwidth(t1.r),.004);c=mix(c,pal[24],.4*(1.-smoothstep(.4,1.2,k))*(1.-smoothstep(300.,1500.,vz)));
 if(cut)c=mix(pal[21],c,smoothstep(.74,.9,up));
 if(bank){float sl=1.-smoothstep(.82,.95,up),hq=fract((w.x*.8+w.z*.6)*.33+.25*sin(w.y*1.7));vec3 gs=mix(pal[12]*.86,pal[24],.3*step(.78,hq)*(1.-smoothstep(150.,620.,vz)));c=mix(c,mix(gs,pal[21]*.92,h.y),sl*(1.-g.r));}
 {float sl=sqrt(max(0.,1.-up*up))/max(up,.2),hq=w.y/1.4+.35*vn_(w.xz*.05),hw=fwidth(hq);c*=1.-.24*smoothstep(.09,.55,sl);c=mix(c,pal[24],.34*smoothstep(.17,.42,sl)*(1.-g.r)*(1.-smoothstep(.12,.34,hw))*(1.-smoothstep(max(.05,hw*.7),max(.05,hw*.7)+hw,abs(fract(hq)-.5)))*step(.22,vn_(w.xz*.16+3.)));}
 c*=1.-.34*t2.b*t2.b;c*=mix(1.,.62+.5*max(0.,dot(n,normalize(vec3(-.62,.62,.48)))),smoothstep(.02,.3,1.-up));}
#endif
#if KIND==0
bool fen=s>68&&s<73;if(fen){// fences: bars, pales, mesh or timber rails cut out of a single strip, thinning to fewer bars far away
 float H=vn.y,h=vc.y,fx=max(fwidth(vc.x),1e-4),fy=max(fwidth(vc.y),1e-4),sp=s==69?.2:s==70?.3:s==71?.32:2.2,k=sp*exp2(ceil(max(0.,log2(fx*(s==70?2.6:4.5)/sp)))),d=abs(fract(vc.x/k)-.5)*k,ps=abs(fract(vc.x/2.6)-.5)*2.6;bool on=false;
 if(s==69){float tip=max(0.,h-(H-.2)),r=length(vec2(fract(vc.x/.4)-.5,(h-(H-.46))/.4))*.4;on=d<max(.022,fx*.55)+(tip>0.?.045*(1.-tip/.2)*step(.03,tip):0.)||abs(h-(H-.22))<max(.025,fy*.6)||abs(h-(H-.7))<max(.02,fy*.5)||abs(h-.12)<max(.025,fy*.5)||(ps<max(.05,fx*.8)&&h<H-.05)||(fx<.05&&abs(r-.13)<max(.018,fx*.6));}
 else if(s==70){float w=k*.33,t=abs(fract((d/w)*1.5)-.5)*2.;on=d<w&&h<H-.2*(fx<.06?1.-t:smoothstep(0.,w,d))||abs(h-.5)<max(.04,fy*.5)||abs(h-(H-.6))<max(.04,fy*.5);c*=d<w?1.-.16*step(d,.03)*step(fx,.05):.6;c*=.9+.2*h2(vec2(floor(vc.x/k),5.));c=mix(c,pal[31],.4*step(.93,h2(vec2(floor(vc.x/.3),2.)))*step(h,H*.6));}
 else if(s==71)on=fx<.05&&min(abs(fract((vc.x+h)/.3)-.5),abs(fract((vc.x-h)/.3)-.5))>.44||ps<max(.045,fx*.7)||abs(h-(H-.05))<max(.04,fy*.6)||abs(h-H*.5)<max(.025,fy*.5);
 else on=abs(fract(vc.x/2.2)-.5)*2.2<max(.08,fx*.7)||abs(h-(H-.12))<max(.07,fy*.6)||abs(h-H*.45)<max(.05,fy*.5);
 if(!on)discard;}
#else
const bool fen=false;
#endif
#if KIND==0||KIND==3
if(s==47){// a bank of seats, two thirds full, mostly in black and white
 float ro=floor(vc.y/.95),se=floor(vc.x/.75),near2=1.-smoothstep(90.,420.,vz),ai=step(abs(fract(vc.x/11.)-.5),.045),h=h2(vec2(se,ro));vec2 q=vec2(fract(vc.x/.75)-.5,fract(vc.y/.95)-.45);
 vec3 who=h<.24?pal[24]:h<.46?pal[33]:h<.58?pal[43]:h<.63?pal[31]:pal[47];float dot_=1.-smoothstep(.3,.42,length(q));vec3 avg=mix(pal[47],pal[43],.3);
 vec3 d=mix(pal[47]*(1.-.22*step(fract(vc.y/.95),.16)),who,dot_*step(h,.66));c=mix(mix(avg,d,near2),pal[43],ai*.8);a=.5;}
if(s==65||s==67||(s==33||s==61)&&vc.y>.001&&vn.x<.5){float e=abs(fract(vc.x*2.)-.5),k=fwidth(vc.x*2.);c*=mix(.9+.2*h2(floor(vec2(vc.x*2.,vc.y*.5))+7.),1.,smoothstep(.5,1.1,k));if(k<.4)c*=1.-.3*step(.45,e);}
if((s==66||s==73)&&abs(nn.y)<.6){vec2 t=normalize(vec2(-nn.z,nn.x)+1e-5);float ro=floor(w.y/.95),bx=dot(w.xz,t)/1.9+.5*mod(ro,2.),k=max(fwidth(w.y/.95),fwidth(bx));c*=1.+(1.-smoothstep(.3,.9,k))*(.16*(h2(vec2(floor(bx),ro))-.5)-.16*max(step(fract(w.y/.95),.07),step(fract(bx),.035)));}
if(s==59||s==60){vec2 f=fract(vc),w=fwidth(vc);float k=max(w.x,w.y),t=h2(floor(vc*vec2(1.,.5))+3.);c*=mix(.8+.34*t,.97,smoothstep(.5,1.1,k));if(k<.3)c*=1.-.3*step(min(min(f.x,1.-f.x),min(f.y,1.-f.y)),.045);}
#endif
#if KIND==0||KIND==2
if(vn.x>.5&&s>47){// modern walls: glass, concrete bands, pale panels, dark fins, deep grids, lattices
 vec2 f=fract(vc),i=floor(vc),fw=fwidth(vc);float k=max(fw.x,fw.y),fade=smoothstep(.3,.85,k),h=h2(i+vh*37.),m=0.;vec3 dk=pal[22],g=h<.36?pal[29]:dk,wl=c,gl=g,av=dk;
 if(s==48){gl=mix(c,g,.25+.45*h);av=mix(c,dk,.4);wl=mix(c,pal[33],.35);m=step(.07,fract(f.x*2.))*step(.16,f.y);}
 else if(s==49){m=step(.34,f.y)*step(f.y,.8)*step(.09,f.x);wl=c*(1.-.14*step(f.y,.05));}
 else if(s==50){float o=.1+.42*h2(i*1.7+vh);m=step(o,f.x)*step(f.x,o+.34)*step(.08,f.y)*step(f.y,.86)*step(.1,h);wl=c*(.93+.1*h2(i+5.))*(1.-.12*step(f.y,.04));}
 else if(s==51){float q=floor(vc.x*1.5);gl=mix(c,g,.2+.4*h);gl=mix(gl,pal[48],.5*step(.66,h2(vec2(q,vh*9.))));gl*=1.-.2*step(f.y,.12);av=c;wl=mix(pal[24],c,.2);m=step(.24,fract(vc.x*1.5));}
 else if(s==52||s==55){m=step(.14,f.x)*step(f.x,.86)*step(.1,f.y)*step(f.y,.88);gl=mix(g,pal[24],.45*step(.66,f.y));}
 else if(s==56){wl=c*(1.-.16*step(fract(vc.x*3.),.13)*(1.-fade));float dr=step(.62,h2(vec2(i.x,vh)));if(i.y<.5&&dr>.5){m=step(.14,f.x)*step(f.x,.86)*step(f.y,.92);gl=mix(pal[17],pal[24],.35+.25*step(.5,fract(f.y*7.)));}av=wl;}
 else if(s==57){float ch=step(.27,f.x)*step(f.x,.73);m=ch*step(.2,f.y)*step(f.y,.94);wl=mix(c,c*.7,ch*step(.5,vc.y));av=mix(c,dk,.55);}
 else if(s==63){float r=step(.48,f.y)*step(f.y,.86);m=r*step(.05,fract(f.x*2.));wl=c*(1.-.12*step(fract(vc.y*11.),.16)*(1.-smoothstep(.02,.07,k)));if(f.y>.41&&f.y<.48)wl=mix(pal[43],c,.25);gl=mix(g,pal[48],.35*step(.6,h));}
 else if(s==64){float e=step(.2,f.x)*step(f.x,.8)*step(.1,f.y)*step(f.y,.94),q=step(.27,f.x)*step(f.x,.73)*step(.17,f.y)*step(f.y,.87),mu=step(.035,abs(f.x-.5))*step(.03,abs(f.y-.58));m=q*mu;wl=c*(1.-.1*step(fract(vc.y*11.),.16)*(1.-smoothstep(.02,.07,k)));if(e>.5||fract(vc.y)<.05)wl=pal[33];av=mix(c,pal[33],.35);}
 else if(s==58){m=step(.18,f.x)*step(f.x,.68)*step(.12,f.y)*step(f.y,.86);wl=c*(1.-.09*step(fract(vc.y*11.),.16)*(1.-smoothstep(.02,.07,k)));if(h2(vec2(i.x,vh))>.55&&i.y>.5&&f.y<.36&&f.x>.08&&f.x<.78){m=0.;wl=pal[43];}}
 else{float d=min(abs(fract((vc.x+vc.y)*.5)-.5),abs(fract((vc.x-vc.y)*.5)-.5));m=step(s==53?.055:.09,d);if(s==53){wl=pal[32];gl=mix(c,dk,.35+.3*h);av=c;}else{wl=c;gl=mix(pal[48],g,.35+.4*h);av=pal[48];}}
 if(i.y<.5&&vn.y>2.5&&(s<53||s>56)){m=step(.07,f.x)*step(.06,f.y)*step(f.y,.84);gl=h<.5?pal[23]:dk;}
 if(vc.y<0.||i.y>vn.y-.5)m=0.;c=mix(mix(wl,gl,m),mix(wl,av,.5),fade);if(m>.5&&fade<.4)a=.5;}
if(vn.x>.5&&s<47){vec2 f=fract(vc),i=floor(vc),fw=fwidth(vc);float k=max(fw.x,fw.y),fade=smoothstep(.28,.7,k);
bool stn=s==0||(s>38&&s<42),brk=s==1||s==2||s==42||s==45,dr=stn||s==42||s==44||s==45;
bool shop=s!=39&&!(w.z<-1185.&&w.x<-440.&&w.x>-1000.)&&i.y<.5&&vn.y>1.5&&vh<5.&&h2(vec2(floor(i.x/3.),vh*91.))<(dr?.85:.5);
float near1=1.-smoothstep(60.,210.,vz),far=(1.-fade)*(1.-smoothstep(260.,700.,vz)),fine=1.-smoothstep(.02,.055,k);
// the wall itself: coursed brick or squared stone, soot under the ledges, and each house along a terrace a little different
if(dr||brk){float pl=floor(i.x/3.);if(vn.x>5.)c*=.9+.2*h2(vec2(pl,floor(vh*77.)));
 if(brk){float row=floor(vc.y*15.),bx=vc.x*9.+.5*mod(row,2.);c*=1.+near1*(.16*(h2(vec2(floor(bx),row))-.5)-.13*max(step(fract(vc.y*15.),.2),step(fract(bx),.1)));}
 else if(stn){float row=floor(vc.y*7.),bx=vc.x*3.3+.5*mod(row,2.);c*=1.+(1.-smoothstep(110.,330.,vz))*(.15*(h2(vec2(floor(bx),row)+3.)-.5)-.2*max(step(fract(vc.y*7.),.11),step(fract(bx),.045)));}
 if(dr){c*=1.-.26*far*smoothstep(.45,.85,vn_(vec2(vc.x*1.7,vc.y*.4+vh*9.)))*smoothstep(0.,1.,vn_(vec2(vc.x*7.,vc.y*.6)));}}
float m=0.;vec3 g=h2(i+vh*37.)<.42?pal[29]:pal[22];bool off=vc.y<0.||i.y>vn.y-.5;
if(shop&&dr&&!off){// a shopfront: stall riser, glazing between pilasters, a door, and a painted fascia
 float un=floor(i.x/3.),h=h2(vec2(un,vh*53.));vec2 p=vec2((mod(i.x,3.)+f.x)/3.,f.y);int ci=h<.2?16:h<.38?31:h<.55?22:h<.7?24:h<.85?32:33;vec3 sc=pal[ci];
 float pane=step(.06,p.x)*step(p.x,.94)*step(.19,p.y)*step(p.y,.64)*step(.06,abs(fract(p.x*6.+.5)-.5)),door=step(.42,p.x)*step(p.x,.58)*step(p.y,.64);
 vec3 q=mix(sc,pal[24],.12);q=mix(q,mix(sc,pal[24],.35),door);m=max(pane,door*step(.2,p.y)*step(abs(p.x-.5),.055));
 q=mix(q,sc,step(.67,p.y)*step(p.y,.9));float tx=step(.22,p.x)*step(p.x,.78)*step(.745,p.y)*step(p.y,.83)*step(fract(p.x*17.+h*9.),.62)*step(.2,h2(vec2(floor(p.x*17.+h*9.),un)));q=mix(q,ci==33?pal[24]:pal[33],tx*fine);
 q=mix(q,pal[33],step(.9,p.y)*step(p.y,.95));c=mix(c,q,step(p.y,.95)*(1.-.4*fade));g=pal[23];}
else if(!off){if(s==39){vec2 q=vec2((f.x-.5)*2.7,(f.y-.62)*3.4);m=f.y<.62?step(abs(q.x),.72)*step(.14,f.y):step(length(q),.72);c=mix(c,mix(c,vec3(1.),.24),far*(1.-m)*(f.y<.62?step(abs(q.x),.95):step(length(q),.95)));}
 else if(dr){m=step(.29,f.x)*step(f.x,.71)*step(.2,f.y)*step(f.y,.8);vec3 lt=mix(stn?c:pal[39],vec3(1.),.2);if(s==44)lt=mix(c,pal[24],.28);float fr=max(step(.22,f.x)*step(f.x,.78)*max(step(.14,f.y)*step(f.y,.2),step(.8,f.y)*step(f.y,.89)),stn?step(.24,f.x)*step(f.x,.76)*step(.18,f.y)*step(f.y,.86):0.);c=mix(c,lt,fr*far*(1.-m));}
 else if(shop){m=step(.1,f.x)*step(f.x,.9)*step(f.y,.68);g=pal[23];}else m=step(.27,f.x)*step(f.x,.73)*step(.24,f.y)*step(f.y,.78);}
if(dr){vec3 lt=mix(stn?c:pal[39],vec3(1.),.2);if(i.y<.5&&stn&&!shop)c=mix(c,pal[24],.2*far*step(fract(vc.y*5.),.16));if(s!=44&&i.y>.5&&i.y<1.5)c=mix(c,lt,far*step(f.y,.07));c=mix(c,lt,step(vn.y-.2,vc.y));c=mix(c,pal[24],.36*far*step(vn.y-.27,vc.y)*step(vc.y,vn.y-.2));}
vec3 gl=mix(g,mix(pal[22],pal[29],.42),fade);
if(dr&&!shop&&s!=39){// sash bars
 vec2 q=vec2((f.x-.29)/.42,(f.y-.2)/.6);float bar=max(max(step(q.x,.08),step(.92,q.x)),max(max(step(q.y,.05),step(.95,q.y)),max(step(abs(q.y-.5),.03),step(abs(q.x-.5),.03))));gl=mix(gl,pal[33],bar*fine*.9);}
c=mix(c,gl,m*(1.-fade)+fade*.2);if(m>.5&&fade<.5)a=.5;}
#endif
#if KIND!=1
if((s==21||s==46)&&up<.6){float row=floor(w.y/.62);vec2 t=normalize(vec2(-n.z,n.x)+1e-5);float bx=dot(w.xz,t)/1.25+.5*mod(row,2.)+.2*h2(vec2(row,3.)),nr=1.-smoothstep(110.,380.,vz);c*=1.+nr*(.24*(h2(vec2(floor(bx),row))-.5)-.24*max(step(fract(w.y/.62),.1),step(fract(bx),.05)))-.12*smoothstep(.4,.8,vn_(vec2(dot(w.xz,t)*.3,w.y*.12)));}
if(s>78&&up<.6){float row=floor(w.y/.3),nr=1.-smoothstep(50.,190.,vz);vec2 t=normalize(vec2(-n.z,n.x)+1e-5);float bx=dot(w.xz,t)/.8+.5*mod(row,2.);c*=.95+.1*vn_(vec2(dot(w.xz,t)*.25,w.y*.2));if(nr>0.)c*=1.+nr*(.13*(h2(vec2(floor(bx),row))-.5)-(s==80?.07:.13)*max(step(fract(w.y/.3),.16),step(fract(bx),.07)));}
if(s!=10){float li=dot(n,normalize(vec3(-.62,.62,.48)));c*=.86+.2*li;if(vn.x>.5)c*=.88+.12*smoothstep(-.2,1.6,vc.y);}
#endif
#if KIND==0
if(s==74){// the sliced edge of the ground: turf or tarmac, then earth, clay and a pencilled bottom line
 if(vc.y<0.){o0=vec4(0.);o1=vec4(0.,0.,0.,9000.);return;}
 float t=vc.x,d=vc.y,e=vn_(vec2(t*.05,d*.22)),q=d+1.1*(vn_(vec2(t*.03,3.))-.5);c=mix(pal[17],pal[45],.3+.3*e);c=mix(c,mix(pal[17],pal[10],.55),smoothstep(3.6,3.9,q+.8*e));c=mix(c,mix(pal[43],pal[10],.45),smoothstep(8.,8.3,q-.9*e));
 c*=1.-.1*step(.86,fract(q*.55+.3*e));c=mix(c,pal[24],.5*(1.-smoothstep(.45,.6,d)));vec2 cl=floor(vec2(t/1.7,d/1.1));vec2 f=fract(vec2(t/1.7,d/1.1))-.5;c=mix(c,pal[24],.25*step(.86,h2(cl))*step(length(f+.3*(h2(cl+3.)-.5)),.2)*(1.-smoothstep(150.,600.,vz)));a=1.;}
if(s==75){float k=(vc.x+vc.y)/1.5,fk=fwidth(k);c=mix(pal[47],pal[9],.35);c=mix(c,pal[24],.4*mix(step(.8,fract(k)),.2,smoothstep(.25,.7,fk)));a=1.;}
#endif
o0=vec4(c,a);o1=vec4(n.x,n.z,w.y,vz);if(fen){o0.a=.75;o1.xy=vec2(0.);}}`;
const U={pal,clock,ground:{value:null},ground2:{value:null},ground3:{value:null},look:{value:1},st:{value:[0,1,2].map(()=>new T.Vector4(1e6,1e6,1,0))},box:{value:new T.Vector4},cutr:{value:Array.from({length:12},()=>new T.Vector4(1e7,1e7,1e7,1e7))}};
const make=d=>new T.ShaderMaterial({glslVersion:T.GLSL3,side:T.DoubleSide,uniforms:U,vertexShader:VS,fragmentShader:FS,defines:d||{}});
// one large shader, compiled as several small ones: ground, windowed walls, plain surfaces, and everything else. Only pieces at the edge of the map test for the cut
const paint=make({KIND:0,EDGE:1}),plain_=make({KIND:3,EDGE:1}),walk=make({KIND:3,EDGE:1,WALK:1}),puff=make({KIND:3,EDGE:1,PUFF:1}),SKIN=[[paint,paint],[make({KIND:1}),make({KIND:1,EDGE:1})],[make({KIND:2}),make({KIND:2,EDGE:1})],[make({KIND:3}),plain_]];
const kindOf=(s,c)=>s==10||s==36||s==37?1:s>68&&s<73||s==74||s==75||s==15?0:c&&c[0]>.5?2:3;

const dress=(g,slot)=>{const n=g.attributes.position.count,f=(k,s,v)=>g.setAttribute(k,new T.BufferAttribute(new Float32Array(n*s).fill(v),s));f('slot',1,slot);f('cell',2,0);f('cnt',2,0);f('seed',1,0);return g};
let free;const steel=16,granite=17,road=18,pale=21,stone=21,white=3,timber=20,two={};
const mat=c=>({'#aebfc4':4,'#c9bfae':0,'#4b5157':9,'#e6e8e5':3,'#c6c1b8':4,'#f7f7f4':33,'#16191c':24})[c]??21;
'''+bridges+'''
{
let ren;try{ren=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'})}catch{$('msg').textContent='This model needs WebGL, which this browser has switched off.';throw 0}
$('v').append(ren.domElement);ren.outputColorSpace=T.LinearSRGBColorSpace;
ren.domElement.setAttribute('role','img');ren.domElement.setAttribute('aria-label','3D model of Newcastle and Gateshead drawn in pencil and muted paint, with people and traffic');
const pic=n=>new T.TextureLoader().loadAsync(n).then(t=>{t.flipY=false;t.anisotropy=8;t.colorSpace=T.NoColorSpace;return t});
const[D,...pics]=await Promise.all([fetch('city.json').then(r=>{if(!r.ok)throw 0;return r.json()}),...['ground.webp','ground2.webp','ground3.webp'].map(pic)]).catch(()=>{$('msg').textContent='The city did not load. Try reloading the page.';throw 0});
U.ground.value=pics[0];U.ground2.value=pics[1];U.ground3.value=pics[2];D.mstairs.forEach(([x,z,a,b],i)=>{const l=Math.hypot(a,b);U.st.value[i].set(x,z,a/l,b/l)});
const{ext:[X0,Z0,X1,Z1],nx,nz,st}=D,hh=(i,j)=>D.h[Math.min(nz-1,Math.max(0,j))*nx+Math.min(nx-1,Math.max(0,i))]/10;U.box.value.set(X0,Z0,X1-X0,Z1-Z0);const CUT=D.cut,EDGE=D.edge,slices=EDGE.map(()=>[]),whole=(x0,z0,x1,z1)=>CUT.some(q=>x0>q[0]+1&&z0>q[1]+1&&x1<q[2]-1&&z1<q[3]-1);CUT.forEach((q,i)=>U.cutr.value[i].set(...q));
const ground=(x,z)=>{const a=(x-X0)/st,b=(z-Z0)/st,i=Math.floor(a),j=Math.floor(b),u=a-i,v=b-j;return(hh(i,j)*(1-u)+hh(i+1,j)*u)*(1-v)+(hh(i,j+1)*(1-u)+hh(i+1,j+1)*u)*v};
// the lie of the land on a 4 m grid, used to keep the camera out of the ground and out of buildings
const HG=4,HW=Math.ceil((X1-X0)/HG)+1,HH=Math.ceil((Z1-Z0)/HG)+1,land=new Float32Array(HW*HH),roofs=new Float32Array(HW*HH).fill(-99);
for(let j=0;j<HH;j++)for(let i=0;i<HW;i++)land[j*HW+i]=ground(X0+i*HG,Z0+j*HG);
{const put_=(x,z,v)=>{const i=Math.round((x-X0)/HG),j=Math.round((z-Z0)/HG);if(i>=0&&j>=0&&i<HW&&j<HH)land[j*HW+i]=v};
for(const f of D.cuts){const{x,z,s,nx:n,nz:q,h}=f;for(let j=0;j<q;j++)for(let i=0;i<n;i++){const v=h[j*n+i]/(f.q??10);if(v>-50)put_(x+i*s,z+j*s,v)}}
for(const q of D.slots)for(let i=0;i<q.length-7;i+=7)for(let a=0;a<=1;a+=.25)for(let b=0;b<=1;b+=.2){const L=(k)=>q[i+k]+(q[i+7+k]-q[i+k])*a;put_(L(0)+(L(3)-L(0))*b,L(1)+(L(4)-L(1))*b,L(6))}
for(const[lo,hi,,,r]of D.b){let a=1e9,b=-1e9,n=r.length;for(let i=1;i<n;i+=2){a=Math.min(a,r[i]);b=Math.max(b,r[i])}for(let j=Math.max(0,Math.ceil((a-Z0)/HG));j<=Math.min(HH-1,(b-Z0)/HG);j++){const z=Z0+j*HG,c=[];for(let i=0;i<n;i+=2){const x1=r[i],z1=r[i+1],x2=r[(i+2)%n],z2=r[(i+3)%n];if(z1>z!=z2>z)c.push(x1+(z-z1)/(z2-z1)*(x2-x1))}c.sort((p,q)=>p-q);for(let k=0;k+1<c.length;k+=2)for(let i=Math.max(0,Math.ceil((c[k]-X0)/HG));i<=Math.min(HW-1,(c[k+1]-X0)/HG);i++)roofs[j*HW+i]=Math.max(roofs[j*HW+i],hi)}}}
const ground2=(x,z)=>{const a=Math.min(HW-1.001,Math.max(0,(x-X0)/HG)),b=Math.min(HH-1.001,Math.max(0,(z-Z0)/HG)),i=a|0,j=b|0,u=a-i,v=b-j,q=j*HW+i;return(land[q]*(1-u)+land[q+1]*u)*(1-v)+(land[q+HW]*(1-u)+land[q+HW+1]*u)*v};
const roof=(x,z)=>{const i=Math.round((x-X0)/HG),j=Math.round((z-Z0)/HG);return i<0||j<0||i>=HW||j>=HH?-99:roofs[j*HW+i]};
const sc=new T.Scene,F={};

// geometry goes into tiles so that off-screen parts of the city are skipped
let band='';const tiles=new Map,SZ={position:3,normal:3,slot:1,cell:2,cnt:2,seed:1};
class Buf{constructor(){this.n=0;this.cap=12000;this.a={};for(const k in SZ)this.a[k]=new Float32Array(this.cap*SZ[k])}
 grow(m){if(this.n+m<=this.cap)return;while(this.n+m>this.cap)this.cap*=2;for(const k in SZ){const b=new Float32Array(this.cap*SZ[k]);b.set(this.a[k]);this.a[k]=b}}}
const tile=(x,z,kd)=>{const k=((Math.floor(x/420)+32)*64+Math.floor(z/420)+32)*12+(band=='N'?1:band=='F'?2:0)*4+kd;let t=tiles.get(k);if(!t)tiles.set(k,t=new Buf);return t};
const rim=(x,z)=>EDGE.some(([a,c,lo,hi])=>Math.abs((a?z:x)-c)<40&&(a?x:z)>lo-40&&(a?x:z)<hi+40);
let slicing=false;
const raw=(p,slot,cell,cnt,seed=0,nor)=>{const t=tile(p[0],p[2],kindOf(slot,cnt)),m=p.length/3;t.grow(m);const{position:P,normal:N,slot:S,cell:C,cnt:Q,seed:H}=t.a;
if(!slicing&&(m>300||rim(p[0],p[2])||Math.abs(p[3]-p[0])+Math.abs(p[5]-p[2])+Math.abs(p[m*3-3]-p[0])+Math.abs(p[m*3-1]-p[2])+Math.abs(p[6]-p[0])+Math.abs(p[8]-p[2])>30))for(let k=0;k<EDGE.length;k++){const ax=EDGE[k][0]?2:0,C=EDGE[k][1],D_=slices[k];if(slot==15||(slot==10&&band=='F'))continue;for(let o=0;o<m*3;o+=9){const c0=p[o+ax]-C,c1=p[o+3+ax]-C,c2=p[o+6+ax]-C;if((c0<0)==(c1<0)&&(c1<0)==(c2<0))continue;const c=[c0,c1,c2],q=[];for(let e=0;e<3;e++){const f=(e+1)%3;if((c[e]<0)!=(c[f]<0)){const t=c[e]/(c[e]-c[f]),g=o+e*3,h=o+f*3;q.push(p[g+2-ax]+(p[h+2-ax]-p[g+2-ax])*t,p[g+1]+(p[h+1]-p[g+1])*t)}}D_.push(slot,...q)}}
for(let i=0;i<m;i+=3){const o=i*3,ax=p[o+3]-p[o],ay=p[o+4]-p[o+1],az=p[o+5]-p[o+2],bx=p[o+6]-p[o],by=p[o+7]-p[o+1],bz=p[o+8]-p[o+2];let x=ay*bz-az*by,y=az*bx-ax*bz,z=ax*by-ay*bx;const l=Math.hypot(x,y,z)||1;
for(let j=0;j<3;j++){const k=t.n+i+j,q=(i+j)*3;P[k*3]=p[q];P[k*3+1]=p[q+1];P[k*3+2]=p[q+2];if(nor){N[k*3]=nor[q];N[k*3+1]=nor[q+1];N[k*3+2]=nor[q+2]}else{N[k*3]=x/l;N[k*3+1]=y/l;N[k*3+2]=z/l}
S[k]=slot;if(cell){C[k*2]=cell[(i+j)*2];C[k*2+1]=cell[(i+j)*2+1]}if(cnt){Q[k*2]=cnt[0];Q[k*2+1]=cnt[1]}H[k]=seed}}t.n+=m};
const put=(g,slot)=>{const n=g.index?g.toNonIndexed():g,p=n.attributes.position.array,m=n.attributes.normal?.array;for(let i=0;i<p.length;i+=2700)raw(p.subarray(i,i+2700),slot,0,0,0,m?.subarray(i,i+2700))};
// is this spot clear of any road that passes below height t?
const roads=[];for(const e of D.net){const p=e[5];for(let i=0;i<p.length-5;i+=3){const n=Math.ceil(Math.hypot(p[i+3]-p[i],p[i+5]-p[i+2])/1.5)||1;for(let k=0;k<n;k++){const f=k/n;roads.push([p[i]+(p[i+3]-p[i])*f,p[i+1]+(p[i+4]-p[i+1])*f,p[i+2]+(p[i+5]-p[i+2])*f,Math.min(3.6,e[3]/2)])}}}
free=(x,z,r,t)=>roads.every(q=>q[1]>t-2||Math.hypot(q[0]-x,q[2]-z)>r+q[3]);
const gx1=x=>Math.max(X0,Math.min(X1,x)),gz1=z=>Math.max(Z0,Math.min(Z1,z));

// the sheet is not a plain rectangle: it steps out to the west and south to reach the Staithes
const cX=v=>Math.max(0,Math.min(nx-1,Math.round((v-X0)/st))),cZ=v=>Math.max(0,Math.min(nz-1,Math.round((v-Z0)/st))),sheet_=CUT.map(([a,b,c,d])=>[a-10.5,b-10.5,c+10.5,d+10.5]).map(([a,b,c,d])=>[cX(a),cZ(b),cX(c),cZ(d)]),inS=(i,j)=>i>=0&&j>=0&&i<nx-1&&j<nz-1&&sheet_.some(q=>i>=q[0]&&i<q[2]&&j>=q[1]&&j<q[3]);
// hills, quaysides, river, cut edges
{const nrm=(i,j)=>{const x=hh(i-1,j)-hh(i+1,j),z=hh(i,j-1)-hh(i,j+1),y=2*st,l=Math.hypot(x,y,z);return[x/l,y/l,z/l]};
const cell=(i,j,s)=>{if(!inS(i,j))return;const h=[hh(i,j),hh(i,j+s),hh(i+s,j),hh(i+s,j+s)];if(Math.max(...h)<-5)return;const x=X0+i*st,z=Z0+j*st,X=Math.min(X1,x+st*s),Z=Math.min(Z1,z+st*s),a=nrm(i,j),b=nrm(i,j+s),c=nrm(i+s,j),d=nrm(i+s,j+s);raw([x,h[0],z,x,h[1],Z,X,h[2],z,X,h[2],z,x,h[1],Z,X,h[3],Z],10,0,0,0,[...a,...b,...c,...c,...b,...d])};
const flat=(i,j,s,e)=>{for(let q=0;q<=s;q++)for(let p=0;p<=s;p++){const u=p/s,v=q/s,h=(hh(i,j)*(1-u)+hh(i+s,j)*u)*(1-v)+(hh(i,j+s)*(1-u)+hh(i+s,j+s)*u)*v;if(p<s&&q<s&&!inS(i+p,j+q)||hh(i+p,j+q)<-4||Math.abs(hh(i+p,j+q)-h)>e)return false}return true};
const fan=(i,j,s)=>{const E=[];for(let k=0;k<s;k++)E.push([i,j+k]);for(let k=0;k<s;k++)E.push([i+k,j+s]);for(let k=0;k<s;k++)E.push([i+s,j+s-k]);for(let k=0;k<s;k++)E.push([i+s-k,j]);const c=[i+s/2,j+s/2],p=[],n=[],v=([a,b])=>{p.push(Math.min(X1,X0+a*st),hh(a,b),Math.min(Z1,Z0+b*st));n.push(...nrm(a,b))};E.forEach((e,k)=>{v(e);v(E[(k+1)%E.length]);v(c)});raw(p,10,0,0,0,n)};
let tol;const split=(i,j,s)=>{if(i>=nx-1||j>=nz-1)return;if(s>1&&i+s<=nx-1&&j+s<=nz-1&&flat(i,j,s,s==2?tol[1]:s==4?tol[0]:tol[2])){band=='N'?fan(i,j,s):cell(i,j,s);return}if(s==1){cell(i,j,1);return}const h=s/2;for(const[a,b]of[[0,0],[h,0],[0,h],[h,h]])split(i+a,j+b,h)};
band='N';tol=[.08,.08,.08];for(let j=0;j<nz-1;j+=8)for(let i=0;i<nx-1;i+=8)split(i,j,8);band='F';tol=[.45,.6,.7];for(let j=0;j<nz-1;j+=16)for(let i=0;i<nx-1;i+=16)split(i,j,16);band='';
for(const L of D.banks)for(let i=0;i<L.length-6;i+=6){const[x,z,y,X,Z,Y,a,b,c,A,B,C]=L.slice(i,i+12);raw([x,y,z,a,c,b,X,Y,Z,X,Y,Z,a,c,b,A,C,B],10,0,0,0,Array(6).fill([0,1,0]).flat());raw([x,y,z,x,-6,z,a,c,b,a,c,b,x,-6,z,a,-6,b],17)}
for(const[a,b,c,d]of sheet_){const x=X0+a*st,z=Z0+b*st,X=Math.min(X1,X0+c*st),Z=Math.min(Z1,Z0+d*st);raw([x,0,z,x,0,Z,X,0,z,X,0,z,x,0,Z,X,0,Z],15)}
const wall=(x,z,X,Z,a,b)=>{const s=a<0&&b<0?15:21;a=Math.max(a,s==15?-.05:0);b=Math.max(b,s==15?-.05:0);raw([x,a,z,x,-16,z,X,b,Z,X,b,Z,x,-16,z,X,-16,Z],s)};
for(let i=0;i<nx-1;i++)for(let j=0;j<nz;j++){if(inS(i,j-1)==inS(i,j))continue;const z=Math.min(Z1,Z0+j*st);wall(X0+i*st,z,Math.min(X1,X0+(i+1)*st),z,hh(i,j),hh(i+1,j))}
for(let j=0;j<nz-1;j++)for(let i=0;i<nx;i++){if(inS(i-1,j)==inS(i,j))continue;const x=Math.min(X1,X0+i*st);wall(x,Z0+j*st,x,Math.min(Z1,Z0+(j+1)*st),hh(i,j),hh(i,j+1))}}

// buildings: windowed walls, gabled roofs on simple terraces, flat roofs elsewhere
const hash=(x,z)=>{const s=Math.sin(x*12.9898+z*78.233)*43758.5453;return s-Math.floor(s)},chim=[],done=new Map;
const box6=(x,y,z,w,h,d,slot)=>put(new T.BoxGeometry(w,h,d).translate(x,y+h/2,z),slot);
const wallq=(a,b,y0,y1,slot,seed,base)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.3)return;const n=Math.max(1,Math.round(L/2.7)),f=(y1-base)/Math.max(1,Math.round((y1-base)/3.4)),v0=(y0-base)/f,v1=(y1-base)/f;
raw([a[0],y0,a[1],b[0],y0,b[1],a[0],y1,a[1],a[0],y1,a[1],b[0],y0,b[1],b[0],y1,b[1]],slot,[0,v0,n,v0,0,v1,0,v1,n,v0,n,v1],L>2.6&&y1-base>3?[n,Math.round(v1)]:0,seed)};
const inp=(p,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>p[1])!=(r[j][1]>p[1])&&p[0]<(r[j][0]-r[i][0])*(p[1]-r[i][1])/(r[j][1]-r[i][1])+r[i][0])c=!c;return c};
const lifted=new Set(D.up);D.b.forEach(([lo,hi,roof,A,...R],bi)=>{if(A<0)return;const rc=D.rc[bi];const rings=R.map(a=>{const o=[];for(let i=0;i<a.length;i+=2)o.push([a[i],a[i+1]]);return o}),r=rings[0],m=r.reduce((s,p)=>[s[0]+p[0]/r.length,s[1]+p[1]/r.length],[0,0]);
const ky=Math.round(lo*2),under=[ky-1,ky,ky+1].flatMap(k=>done.get(k)||[]).find(d=>Math.abs(d.hi-.4-lo)<.16&&inp(m,d.r)),h0=hash(m[0],m[1]),h=h0,sd=under?h0+10:h0,y0=under?lo+.41:lo;
const old=m[0]>-760&&m[0]<-90&&m[1]>-760&&m[1]<-90,terr=roof&&roof[2]>22&&m[0]>300;
const kind=D.kd[bi]!=null?D.kd[bi]:under?under.kind:terr?[1,1,2,1][h*4|0]:hi-lo>34&&!old?[49,50][h*2|0]:old?(A>2600?[0,50,49,0]:[0,40,41,42,45,44])[h*(A>2600?4:6)|0]:A>1100?[49,2,50,45,48,49][h*6|0]:[1,0,2,3,1,2,1,4][h*8|0],base=under?lo+.4:lo+1.5;
{const k=Math.round((hi-.4)*2);done.has(k)||done.set(k,[]);done.get(k).push({hi,r,kind})}
if(roof){const[x,z,L,W,t,re,rk,hipd]=roof,c=Math.cos(t),s=Math.sin(t),P=(u,v)=>[x+u*c-v*s,z+u*s+v*c],e=re,k=rk,hp=hipd?Math.min(L*.45,W*.55):0,q=[P(-L/2,-W/2),P(L/2,-W/2),P(L/2,W/2),P(-L/2,W/2)];
for(let i=0;i<4;i++)wallq(q[(i+1)%4],q[i],y0,e,kind,sd,base);
const o=.35,Y=(p,y)=>[p[0],y,p[1]],a=P(-L/2-o+hp,0),b=P(L/2+o-hp,0),rs=rc==9||rc==8&&W<11?5:rc;
for(const g of[-1,1]){const p=P(-L/2-o,g*(W/2+o)),n=P(L/2+o,g*(W/2+o)),f=[Y(p,e-.2),Y(a,k),Y(n,e-.2),Y(n,e-.2),Y(a,k),Y(b,k)];raw((g>0?[f[2],f[1],f[0],f[5],f[4],f[3]]:f).flat(),rs)}
for(const g of[-1,1]){const w=hp?W/2+o:W/2,l=g*(L/2+(hp?o:0)),p=[Y(P(l,-w),hp?e-.2:e),Y(P(l-g*hp,0),k-(hp?0:.15)),Y(P(l,w),hp?e-.2:e)];raw((g>0?p:p.reverse()).flat(),hp?rs:kind)}
if(hi-lo<16&&W<15&&kind<48)for(let u=-L/2+1.2+hp;u<=L/2-1-hp;u+=Math.max(8,(L-2.4)/Math.max(1,Math.round(L/12)))){const p=P(u,0);chim.push([p[0],k+1.8,p[1]]);box6(p[0],k-1.2,p[1],1.1,3,1.1,kind==3?1:kind==0||kind>38&&kind<42?21:2)}
}else{rings.forEach((g,ri)=>{let a=0;for(let i=0;i<g.length;i++){const n=g[(i+1)%g.length];a+=g[i][0]*n[1]-n[0]*g[i][1]}const o=(a>0)==(ri==0)?[...g].reverse():g;for(let i=0;i<o.length;i++)wallq(o[i],o[(i+1)%o.length],y0,hi,kind,sd,base)});
const vs=rings.map(g=>g.map(p=>new T.Vector2(p[0],p[1]))),all=vs.flat(),p=[];for(const[a,b,c]of T.ShapeUtils.triangulateShape(vs[0],vs.slice(1))){const s=(all[b].x-all[a].x)*(all[c].y-all[a].y)-(all[c].x-all[a].x)*(all[b].y-all[a].y);for(const i of s>0?[a,c,b]:[a,b,c])p.push(all[i].x,hi,all[i].y)}if(p.length){raw(p,rc);if(lifted.has(bi))raw(p.map((v,i)=>i%3==1?lo:v),4)}}});for(let i=0;i<D.legs.length;i+=4){const[x,z,a,b]=D.legs.slice(i,i+4);box6(x,a-1,z,1.1,b-a+1,1.1,4)}
// landmarks
'''+spires+'''
const surf=(f,{top=10,steep=10,side=21,thick=0,soft=0,far=0}={})=>{const n=f.nx*f.nz,P=new Float32Array(n*3),ok=(i,j)=>i>=0&&j>=0&&i<f.nx&&j<f.nz&&f.h[j*f.nx+i]>-999;
for(let j=0;j<f.nz;j++)for(let i=0;i<f.nx;i++){const k=j*f.nx+i;let h=f.h[k]/10;if(soft&&ok(i,j)){let s=0,c=0;for(let a=-soft;a<=soft;a++)for(let b=-soft;b<=soft;b++)if(ok(i+a,j+b))s+=f.h[(j+b)*f.nx+i+a]/10,c++;h=s/c}P[k*3]=f.x+(i*f.ux-j*f.uz)*f.s;P[k*3+1]=h;P[k*3+2]=f.z+(i*f.uz+j*f.ux)*f.s}
for(let i=0;i<f.sn.length;i+=3){P[f.sn[i]*3]=f.sn[i+1];P[f.sn[i]*3+2]=f.sn[i+2]}
const N=new Float32Array(n*3),v=k=>[P[k*3],P[k*3+1],P[k*3+2]],E=new Map,tris=[],at_=[],face=(...k)=>{const[a,b,c]=k.map(v),x=(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]),y=(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]),z=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);for(const q of k){N[q*3]+=x;N[q*3+1]+=y;N[q*3+2]+=z}tris.push([k,Math.abs(y)/(Math.hypot(x,y,z)||1)]);if(thick>=0)for(let i=0;i<3;i++){const s=k[i],t=k[(i+1)%3],r=t+'_'+s;E.has(r)?E.delete(r):E.set(s+'_'+t,[s,t])}};
for(let j=0;j<f.nz-1;j++)for(let i=0;i<f.nx-1;i++){const a=j*f.nx+i,b=a+f.nx;at_[a]=tris.length;const k=[[a,ok(i,j)],[b,ok(i,j+1)],[b+1,ok(i+1,j+1)],[a+1,ok(i+1,j)]].filter(e=>e[1]).map(e=>e[0]);if(k.length==4){face(a,b,a+1);face(a+1,b,b+1)}else if(k.length==3)face(...k)}
for(let k=0;k<n;k++){const l=Math.hypot(N[k*3],N[k*3+1],N[k*3+2])||1;N[k*3]/=l;N[k*3+1]/=l;N[k*3+2]/=l}
const lay=([k,u])=>raw(k.flatMap(v),(thick<0?k.reduce((s,q)=>s+Math.abs(N[q*3+1]),0)/3<.84:u<.8)?steep:top,0,0,0,k.flatMap(q=>[N[q*3],N[q*3+1],N[q*3+2]]));
if(!far)tris.forEach(lay);else for(const[bd,tl,S_]of[['N',.07,8],['F',.55,8]]){band=bd;const snap=new Set;for(let i=0;i<f.sn.length;i+=3)snap.add(f.sn[i]);const Y=k=>P[k*3+1],go=(i,j,s)=>{if(i>=f.nx-1||j>=f.nz-1)return;const a=j*f.nx+i,w=s*f.nx;if(s>1){let g=i+s<f.nx&&j+s<f.nz;for(let q=0;g&&q<=s;q++)for(let p=0;g&&p<=s;p++){const k=a+q*f.nx+p,u=p/s,v=q/s;g=ok(i+p,j+q)&&!snap.has(k)&&Math.abs(Y(k)-((Y(a)*(1-u)+Y(a+s)*u)*(1-v)+(Y(a+w)*(1-u)+Y(a+w+s)*u)*v))<tl}if(g&&bd=='N'){const E=[];for(let k=0;k<s;k++)E.push(a+k*f.nx);for(let k=0;k<s;k++)E.push(a+w+k);for(let k=0;k<s;k++)E.push(a+w+s-k*f.nx);for(let k=0;k<s;k++)E.push(a+s-k);const c=a+s/2*f.nx+s/2;E.forEach((e,q)=>{const k=[e,E[(q+1)%E.length],c];lay([k,Math.min(...k.map(q=>Math.abs(N[q*3+1])))])});return}if(g){for(const k of[[a,a+w,a+s],[a+s,a+w,a+w+s]])lay([k,Math.min(...k.map(q=>Math.abs(N[q*3+1])))]);return}const h=s/2;go(i,j,h);go(i+h,j,h);go(i,j+h,h);go(i+h,j+h,h);return}
let e=a+1;for(let t=at_[a];t<(at_[a+1]??at_[a+2]??tris.length)&&t<tris.length;t++){if(t-at_[a]>1)break;lay(tris[t])}};for(let j=0;j<f.nz-1;j+=S_)for(let i=0;i<f.nx-1;i+=S_)go(i,j,S_);band=''}
if(thick>=0)for(const[s,t]of E.values()){const A=v(t),B=v(s),lo=w=>[w[0],thick?w[1]-thick:Math.min(w[1]-.1,ground(gx1(w[0]),gz1(w[2]))-2),w[2]],C=lo(A),G=lo(B);raw([...A,...C,...B,...B,...C,...G],side)}};
for(const f of D.fields){const a=f.nx*f.s/2,b=f.nz*f.s/2;F[f.n]=V(f.x+a*f.ux-b*f.uz,f.g,f.z+a*f.uz+b*f.ux);surf(f,f.n=='station'?{top:35,steep:9,side:0,soft:1,thick:6}:{top:35,steep:35,side:35,soft:2})}
F.station=V(-705,33.4,-42);
{const s=D.stadium;F.stjames=V(s.c[0],s.g,s.c[1])}
for(const f of D.cuts)surf(f,f.n=='bank'?{top:37,steep:37,thick:-1,far:1}:{top:36,steep:36,thick:-1,far:1});for(const f of D.decks)surf(f,{thick:1.3});
for(let i=0;i<D.piers.length;i+=4){const[x,z,a,b]=D.piers.slice(i,i+4),w=b-a>14?3:1.5;box6(x,a-2,z,w,b-a+.9,w,21)}

'''+rails+'''
for(let i=0;i<D.trees.length;i+=4){const[x,z,y,h]=D.trees.slice(i,i+4),w=Math.min(5.2,1.3+h*.27);for(const k of[1,0]){band=k?'N':'F';const g=new T.IcosahedronGeometry(k?1:1.1,k);g.scale(w,h*.42,w);g.translate(x,y+h*.62,z);put(g,19);if(k)box6(x,y-.5,z,.8,h*.45,.8,20)}band=''}
const tb=tyne(ground),hl=high(ground),sw=swing(ground),mb=millennium(),kb=edward(D.br.edward),qb=metro(D.br.metro),rb=redheugh(D.br.redheugh);sc.add(tb,hl,sw,mb,kb,qb,rb,jetty());
// where the sheet is cut: the ground in section, and whatever stands across the line sliced clean through
{slicing=true;band='';const Q=.5;for(let k=0;k<EDGE.length;k++){const[ax,C,lo,hi,neg]=EDGE[k],n=Math.ceil((hi-lo)/Q),gr=new Float32Array(n+1).fill(-5),ys=new Map,S=slices[k],E_=C+(neg?.05:-.05),P=(t,y)=>ax?[t,y,E_]:[E_,y,t];
for(let i=0;i<S.length;i+=5){const s=S[i],a=S[i+1]<=S[i+3],t0=a?S[i+1]:S[i+3],y0=a?S[i+2]:S[i+4],t1=a?S[i+3]:S[i+1],y1=a?S[i+4]:S[i+2],g=s==10||s==36||s==37||s==35;for(let j=Math.max(0,Math.ceil((t0-lo)/Q));j<=Math.min(n,(t1-lo)/Q);j++){const f=(lo+j*Q-t0)/Math.max(1e-6,t1-t0),y=y0+(y1-y0)*f;if(g)gr[j]=Math.max(gr[j],y);else(ys.get(j)??ys.set(j,[]).get(j)).push(y)}}
// the underside follows a smoothed lie of the land
const w=90,mn=gr.map((_,j)=>{let m=1e9;for(let i=Math.max(0,j-w);i<=Math.min(n,j+w);i+=6)m=Math.min(m,gr[i]);return m}),ba=mn.map((_,j)=>{let a=0,c=0;for(let i=Math.max(0,j-w);i<=Math.min(n,j+w);i+=6){a+=mn[i];c++}return a/c-12});
const face=(j,J,y0,y1,Y0,Y1,s,d0,d1,D0,D1)=>{const a=lo+j*Q,b=lo+J*Q;raw([...P(a,y0),...P(b,Y0),...P(a,y1),...P(a,y1),...P(b,Y0),...P(b,Y1)],s,[a,d0,b,D0,a,d1,a,d1,b,D0,b,D1],0,0,Array(6).fill(ax?[0,0,neg?-1:1]:[neg?-1:1,0,0]).flat())};
for(let j=0;j<n;){let J=Math.min(n,j+8);while(J>j+1){let ok=true;for(let i=j+1;i<J&&ok;i++){const f=(i-j)/(J-j);ok=Math.abs(gr[i]-gr[j]-(gr[J]-gr[j])*f)<.12}if(ok)break;J=J>j+4?j+4:J-1}
const g=gr[j],G=gr[J],m=Math.min(g,G)-.0,H=ba[j],K=ba[J],top=Math.max(g,G);face(j,J,H,g,K,G,74,g-H,.0,G-K,.0);face(j,J,-60,H,-60,K,74,-5,-5,-5,-5);if(top<.05)face(j,J,Math.min(g,-.05),0,Math.min(G,-.05),0,15,0,0,0,0);j=J}
// buildings and decks
const iv=[];for(const[lo_,hi_,,,r]of D.b){const c=[];for(let i=0;i<r.length;i+=2){const l=(i+2)%r.length,a=r[i+ax]-0,A=r[l+ax]-0,o=1-ax;const u=ax?r[i+1]:r[i],U_=ax?r[l+1]:r[l];if(u<C!=U_<C){const v=ax?r[i]:r[i+1],W=ax?r[l]:r[l+1];c.push(v+(C-u)/(U_-u)*(W-v))}}c.sort((a,b)=>a-b);for(let i=0;i+1<c.length;i+=2)iv.push([c[i],c[i+1]])}
let run=null;const put_=()=>{run=null};
for(let j=0;j<=n;j++){const t=lo+j*Q,Y=ys.get(j)||[],inside=iv.some(q=>t>=q[0]-.05&&t<=q[1]+.05);let a=null,b;if(Y.length){const mx=Math.max(...Y),mi=Math.min(...Y);if(inside){if(mx>gr[j]+1.5){a=gr[j]-.3;b=mx}}else if(mi>gr[j]+1.5&&mx-mi>.25&&mx-mi<9){a=mi;b=mx}}
if(a===null){put_();continue}if(run&&Math.abs(b-run.B)<.9&&Math.abs(a-run.A)<.9){face(j-1,j,run.A,run.B,a,b,75,run.A,run.B,a,b);run={A:a,B:b}}else run={A:a,B:b}}}
slicing=false}
// corners shared between triangles are kept once
const weld=t=>{const n=t.n,{position:P,normal:N,slot:S,cell:C,cnt:Q,seed:H}=t.a,Z=[P,C,H,S].map(a=>new Uint32Array(a.buffer)),q=new Int32Array(n);let sz=1024;while(sz<n*2)sz*=2;const tab=new Int32Array(sz).fill(-1),at=new Uint32Array(n),src=new Uint32Array(n),[p,c,h_,s]=Z;let u=0;
for(let i=0;i<n;i++){const a=i*3,b=i*2,nk=q[i]=Math.round(N[a]*1023)*4194304^Math.round(N[a+1]*1023)*2048^Math.round(N[a+2]*1023);let k=Math.imul(p[a],73856093)^Math.imul(p[a+1],19349663)^Math.imul(p[a+2],83492791)^Math.imul(nk,2654435)^Math.imul(c[b],40503)^Math.imul(c[b+1],69069);k=(k^k>>>15)&sz-1;
for(;;){const e=tab[k];if(e<0){tab[k]=u;src[u]=i;at[i]=u++;break}const j=src[e],A=j*3,B=j*2;if(p[A]==p[a]&&p[A+1]==p[a+1]&&p[A+2]==p[a+2]&&q[j]==nk&&c[B]==c[b]&&c[B+1]==c[b+1]&&s[j]==s[i]&&h_[j]==h_[i]&&Q[B]==Q[b]&&Q[B+1]==Q[b+1]){at[i]=e;break}k=k+1&sz-1}}
const g=new T.BufferGeometry,o={position:new Float32Array(u*3),normal:new Int16Array(u*4),slot:new Uint8Array(u),cell:new Float32Array(u*2),cnt:new Int16Array(u*2),seed:new Float32Array(u)};let x0=1e9,z0=1e9,x1=-1e9,z1=-1e9;
for(let e=0;e<u;e++){const i=src[e],x=P[i*3],z=P[i*3+2];x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z);for(let k=0;k<3;k++){o.position[e*3+k]=P[i*3+k];o.normal[e*4+k]=Math.round(N[i*3+k]*32767)}for(let k=0;k<2;k++){o.cell[e*2+k]=C[i*2+k];o.cnt[e*2+k]=Q[i*2+k]}o.slot[e]=S[i];o.seed[e]=H[i]}
g.setIndex(new T.BufferAttribute(u<65536?Uint16Array.from(at):at,1));for(const k in o)g.setAttribute(k,new T.BufferAttribute(o[k],k=='normal'?4:SZ[k],k=='normal'));return{g,x0,z0,x1,z1}};
let lodK=1;const lod=[],herds=[],fixed=[];for(const[key,t]of tiles){const kd=key%4,w=['','N','F'][(key%12)>>2],a=Math.floor(key/12/64)-32,b=Math.floor(key/12)%64-32,{g,x0,z0,x1,z1}=weld(t),edge=!whole(x0,z0,x1,z1)||U.st.value.some(s=>s.x>x0-12&&s.x<x1+12&&s.y>z0-12&&s.y<z1+12),m=new T.Mesh(g,SKIN[kd][+edge]);
m.matrixAutoUpdate=false;t.a=null;sc.add(m);const l={m,w,x:(+a+.5)*420,z:(+b+.5)*420,near:true};fixed.push(l);if(w)lod.push(l)}tiles.clear();
// nearest pieces are drawn first, so what they hide costs nothing
const thin=()=>{const p=cam.position;for(const l of fixed){const d=Math.hypot(Math.max(0,Math.abs(p.x-l.x)-210),p.y-30,Math.max(0,Math.abs(p.z-l.z)-210));l.m.renderOrder=Math.round(Math.hypot(p.x-l.x,p.z-l.z)/60);if(!l.w)continue;l.near=d<(l.near?620:560)*lodK;l.m.visible=l.near==(l.w=='N')}
for(const h of herds){const d=h.c?Math.hypot(p.x-h.c.x,p.y-h.c.y,p.z-h.c.z)-h.r:p.y-30,far=d>(h.far?(h.c?400:430):(h.c?450:480))*lodK;if(far!=h.far){h.far=far;h.o.geometry=far?h.b:h.a}if(h.c)h.o.visible=d<1700}};
// parked cars and people stand still, so they go into pieces too and are skipped when out of sight
const chop=o=>{const h=herds.findIndex(h=>h.o==o),H=herds[h],by=new Map,A=o.instanceMatrix.array,t=o.geometry.attributes.tone.array;for(let i=0;i<o.count;i++){const k=Math.floor(A[i*16+12]/300)+'_'+Math.floor(A[i*16+14]/300);by.has(k)?by.get(k).push(i):by.set(k,[i])}
for(const l of by.values()){const tn=new T.InstancedBufferAttribute(Float32Array.from(l,i=>t[i]),1),geo=g=>{const q=new T.BufferGeometry;for(const k in g.attributes)if(k!='tone')q.setAttribute(k,g.attributes[k]);q.setAttribute('tone',tn);return q},a=geo(H.a),b=geo(H.b),m=new T.InstancedMesh(a,o.material,l.length);l.forEach((i,j)=>m.instanceMatrix.array.set(A.subarray(i*16,i*16+16),j*16));m.computeBoundingSphere();m.boundingSphere.radius+=4;sc.add(m);herds.push({o:m,a,b,c:m.boundingSphere.center,r:m.boundingSphere.radius})}
herds.splice(h,1);sc.remove(o)};

// ---------- people, smoke and traffic ----------
const rnd=(s=>()=>(s=s*16807%2147483647)/2147483647)(4217);
const model=L=>mergeGeometries(L.map(([x,y,z,w,h,d,slot,tp])=>{const g=new T.BoxGeometry(w,h,d).toNonIndexed();if(tp){const p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)>0){p.setX(i,p.getX(i)*tp[0]);p.setZ(i,p.getZ(i)*tp[1])}g.computeVertexNormals()}g.deleteAttribute('uv');g.translate(x,y+h/2,z);return dress(g,slot)}));
const herd=(g,m,n,tone,lite)=>{const o=new T.InstancedMesh(g,m,n);o.frustumCulled=false;g.setAttribute('tone',new T.InstancedBufferAttribute(new Float32Array(Array.from({length:n},(_,i)=>tone(i))),1));sc.add(o);if(lite){const b=model(lite);b.setAttribute('tone',g.attributes.tone);herds.push({o,a:g,b})}return o};
const M=new T.Matrix4,Q=new T.Quaternion,up=V(0,1,0),one=V(1,1,1);
{const n=D.folk.length/3,g=model([[-.17,0,.06,.2,1.35,.2,40],[.17,0,-.06,.2,1.35,.2,40],[0,1.2,0,.72,1.25,.4,40,[.62,.8]],[0,2.42,.05,.36,.42,.36,40],[0,2.8,.05,.5,.13,.5,27]]),o=herd(g,walk,n,()=>rnd()<.7?27:[1,22,2,16,0,31][rnd()*6|0],[[0,0,0,.72,2.9,.45,40]]);
for(let i=0;i<n;i++){const k=.86+rnd()*.34;o.setMatrixAt(i,M.compose(V(D.folk[i*3],D.folk[i*3+1],D.folk[i*3+2]),Q.setFromAxisAngle(up,rnd()*6.283),V(k,k,k)))}chop(o)}
{const s=chim.filter(()=>rnd()<.05).slice(0,80),n=s.length*6,o=herd(dress(new T.IcosahedronGeometry(1,1).deleteAttribute('uv'),28),puff,n,i=>(i%6)/6+(i/6|0)*.137);for(let i=0;i<n;i++){const c=s[i/6|0];o.setMatrixAt(i,M.makeTranslation(...c))}}
// boxy motors: +z is forward
const car=[[0,.35,0,1.9,.95,4.5,40],[0,1.3,-.35,1.7,.95,2.5,40,[.84,.72]],[0,1.42,.72,1.35,.55,.25,33],[-.82,0,1.45,.35,.85,.85,24],[.82,0,1.45,.35,.85,.85,24],[-.82,0,-1.45,.35,.85,.85,24],[.82,0,-1.45,.35,.85,.85,24],[0,.6,2.28,1.1,.55,.1,33]],
van=[[0,.4,-.5,2.1,2.35,4,40],[0,.4,1.9,2,1.35,1.3,40],[0,1.75,1.5,1.9,.85,.6,33],[-.95,0,1.7,.35,.95,.95,24],[.95,0,1.7,.35,.95,.95,24],[-.95,0,-1.6,.35,.95,.95,24],[.95,0,-1.6,.35,.95,.95,24]],
bus=[[0,.45,0,2.6,1.35,9.2,32],[0,1.8,0,2.62,.8,8.6,22],[0,2.6,0,2.6,.75,9.2,33],[0,3.35,0,2.62,.8,8.6,22],[0,4.15,0,2.5,.35,9,32],[-1.1,0,2.9,.5,1.1,1.1,24],[1.1,0,2.9,.5,1.1,1.1,24],[-1.1,0,-2.7,.5,1.1,1.1,24],[1.1,0,-2.7,.5,1.1,1.1,24]];
{const n=D.parked.length/4,o=herd(model(car),plain_,n,i=>[30,31,5,33,30,21,7,43][(i*7+(i>>3))%8],car.slice(0,2));for(let i=0;i<n;i++){const[x,y,z,a]=D.parked.slice(i*4,i*4+4);o.setMatrixAt(i,M.compose(V(x,y+.05,z),Q.setFromAxisAngle(up,a),one))}chop(o)}
{const n=stands.length/4,o=herd(model(bus.map(q=>q[6]==32?[...q.slice(0,6),40]:q)),plain_,n,i=>[32,61,31,32,61][i%5]);for(let i=0;i<n;i++){const[x,y,z,a]=stands.slice(i*4,i*4+4);o.setMatrixAt(i,M.compose(V(x,y+.05,z),Q.setFromAxisAngle(up,a),one))}}
{const n=topcars.length/4,o=herd(model(car.slice(0,2)),plain_,n,i=>[30,31,5,33,30,21,7,43][(i*7+(i>>3))%8]);for(let i=0;i<n;i++){const[x,y,z,a]=topcars.slice(i*4,i*4+4);o.setMatrixAt(i,M.compose(V(x,y+.05,z),Q.setFromAxisAngle(up,a),one))}window.__top=n}
const bos=new Set(D.bo);const lanes=D.net.map(([a,b,one,w,k,p],bi_)=>{const n=p.length/3,L=[0];for(let i=1;i<n;i++)L.push(L[i-1]+Math.hypot(p[i*3]-p[i*3-3],p[i*3+2]-p[i*3-1]));return{a,b,one,k,p,L,n,bo:bos.has(bi_),len:L[n-1],off:one?0:Math.min(3,Math.max(1.5,w*.24)),two:one&&w>6.6}});
const exits=Array.from({length:D.nn},()=>[]);lanes.forEach((e,i)=>{exits[e.a].push([i,1]);if(!e.one)exits[e.b].push([i,-1])});
const start=(()=>{const c=[];let s=0;for(const e of lanes){s+=e.len*(e.k==1?5.2:e.k&&e.k<4?2.3:e.k?1.7:.8);c.push(s)}return()=>{const r=rnd()*s;let i=c.findIndex(v=>v>r);const e=lanes[i];return{e,d:e.one||rnd()<.5?1:-1,s:rnd()*e.len}}})();
const fleet=[[car,620,()=>rnd()<.72?30:[31,5,2,7][rnd()*4|0],8.2],[van,124,()=>[1,7,31,21][rnd()*4|0],7.4],[bus,50,()=>32,6.6]].map(([g,n,tone,v])=>({o:herd(model(g),plain_,n,tone,g.slice(0,g==bus?5:2)),v,c:Array.from({length:n},()=>({...start(),q:null,o:rnd()<.62?1.75:-1.75}))}));
{const seen=new Map;for(const f of fleet)for(const c of f.c){for(let t=0;t<9;t++){if(c.e.bo&&f.v!=6.6){Object.assign(c,start());continue}const k=c.e.a+'_'+c.e.b+'_'+c.d,l=seen.get(k)||[];if(l.every(s=>Math.abs(s-c.s)>11)){l.push(c.s);seen.set(k,l);break}Object.assign(c,start())}}}
const place=(c,o)=>{const{e}=c,p=e.p,L=e.L,s=c.d>0?c.s:e.len-c.s;let i=c.i||0;if(i>e.n-2)i=0;while(i<e.n-2&&L[i+1]<s)i++;while(i>0&&L[i]>s)i--;c.i=i;const t=(s-L[i])/(L[i+1]-L[i]||1),a=i*3,b=a+3;let dx=(p[b]-p[a])*c.d,dy=(p[b+1]-p[a+1])*c.d,dz=(p[b+2]-p[a+2])*c.d;const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;
const sd=e.two?c.o:e.off;o.x=p[a]+(p[b]-p[a])*t+dz*sd;o.y=p[a+1]+(p[b+1]-p[a+1])*t+.2;o.z=p[a+2]+(p[b+2]-p[a+2])*t-dx*sd;o.a=Math.atan2(dx,dz);o.p=-Math.atan2(dy,l);return o};
// the Swing Bridge: cars turn back while it is open, and it waits for a clear deck before moving
const off=(e,s)=>{let i=0;while(i<e.n-2&&e.L[i+1]<s)i++;const t=(s-e.L[i])/(e.L[i+1]-e.L[i]||1),a=i*3;return Math.hypot(e.p[a]+(e.p[a+3]-e.p[a])*t-sw.position.x,e.p[a+2]+(e.p[a+5]-e.p[a+2])*t-sw.position.z)};
const span_=lanes.reduce((b,e)=>{const d=off(e,e.len/2);return !b||d<b[1]?[e,d]:b},null)[0],onSpan=(c,m=47)=>c.e==span_&&off(c.e,c.d>0?c.s:c.e.len-c.s)<m;let shut=false;
const O={},eu=new T.Euler(0,0,0,'YXZ');
const drive=dt=>{for(const f of fleet){f.c.forEach((c,i)=>{const was=shut&&onSpan(c);c.s+=f.v*dt;if(shut&&!was&&onSpan(c)){c.d=-c.d;c.s=c.e.len-c.s;c.i=0}let hop=0;while(c.s>c.e.len&&hop++<4){c.s-=c.e.len;const at=c.d>0?c.e.b:c.e.a,all=exits[at].filter(([j])=>lanes[j]!=c.e&&!(shut&&lanes[j]==span_)&&!(lanes[j].bo&&f.v!=6.6)),big=all.filter(([j])=>lanes[j].k),w=c.e.k&&big.length&&rnd()<.8?big:all;
if(w.length){const[j,d]=w[rnd()*w.length|0];c.e=lanes[j];c.d=d}else if(c.e.one||c.e.k){do Object.assign(c,start());while(c.e.bo&&f.v!=6.6);c.q=null}else c.d=-c.d;c.i=0}
place(c,O);const g=c.q||(c.q={x:O.x,y:O.y,z:O.z,a:O.a,p:O.p}),k=dt?1-Math.exp(-dt*5):1;if(Math.hypot(O.x-g.x,O.z-g.z)>40)Object.assign(g,O);g.x+=(O.x-g.x)*k;g.y+=(O.y-g.y)*k;g.z+=(O.z-g.z)*k;let da=O.a-g.a;da=Math.atan2(Math.sin(da),Math.cos(da));g.a+=da*k;g.p+=(O.p-g.p)*k;
f.o.setMatrixAt(i,M.compose(V(g.x,g.y,g.z),Q.setFromEuler(eu.set(g.p,g.a,0)),one))});f.o.instanceMatrix.needsUpdate=true}};
drive(0);
'''+trains+'''

// ---------- pencil, paint and paper ----------
const R=new T.WebGLRenderTarget(4,4,{count:2,type:T.HalfFloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter});R.textures[0].type=T.UnsignedByteType;
const post=new T.ShaderMaterial({glslVersion:T.GLSL3,depthTest:false,uniforms:{A:{value:R.textures[0]},G:{value:R.textures[1]},N:{value:null},res:{value:new T.Vector2},u:{value:1},wob:{value:1},far:{value:300},pal,clock},vertexShader:'out vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}',
fragmentShader:`precision highp float;uniform sampler2D A,G,N;uniform vec2 res;uniform float u,clock,far,wob;uniform vec3 pal[83];in vec2 q;out vec4 o;
float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return vn(p)*.5+vn(p*2.1)*.3+vn(p*4.3)*.2;}
vec4 g(vec2 p){vec4 v=texture(G,p);return v.a<.01?vec4(0.,0.,0.,9000.):v;}
float edge(vec2 p,float w){vec2 d=w/res;vec4 c=g(p),l=g(p-vec2(d.x,0.)),r=g(p+vec2(d.x,0.)),b=g(p-vec2(0.,d.y)),a=g(p+vec2(0.,d.y));
float n=length(l.xy-r.xy)+length(a.xy-b.xy),z=(abs(l.a+r.a-2.*c.a)+abs(a.a+b.a-2.*c.a))/min(c.a,min(min(l.a,r.a),min(a.a,b.a)));
float win=abs(texture(A,p-vec2(d.x,0.)).a-texture(A,p+vec2(d.x,0.)).a)+abs(texture(A,p-vec2(0.,d.y)).a-texture(A,p+vec2(0.,d.y)).a);
return max(max(smoothstep(.5,.9,n),smoothstep(.02,.05,z)),smoothstep(.3,.5,win)*.8);}
void main(){vec2 px=q*res,p;vec4 gr=texture(N,q);p=q+(gr.xy-.5)*3.*wob*u/res;vec4 a=texture(A,p),s=g(p);bool sky=s.a>8500.;vec3 c;
float n=gr.z,f=gr.w;
if(sky)c=mix(pal[26],pal[25],q.y*.9)+(n-.5)*.07;
else{c=a.rgb+(f-.5)*.09+(n-.5)*.07;if(abs(s.z)<.04&&dot(s.xy,s.xy)<.01)c+=.05*sin(px.y/(5.*u)+6.*vn(px/(70.*u)+clock*.12));
c=mix(c,pal[26],smoothstep(far*.95,far*4.2,s.a)*.6);}
float e=edge(p,max(.9*u,.95));c=mix(c,pal[24],e*(.42+.42*f)*(1.-smoothstep(far*1.1,far*4.,min(s.a,far*3.))*.72));
c+=(hh(px)-.5)*.035;o=vec4(c,1.);}`});
const quad=new T.Scene;quad.add(new T.Mesh(new T.PlaneGeometry(2,2),post));quad.children[0].frustumCulled=false;const flat=new T.Camera;
const paperT=new T.WebGLRenderTarget(4,4,{depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});post.uniforms.N.value=paperT.texture;
const grain=new T.Scene;grain.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({glslVersion:T.GLSL3,depthTest:false,blending:T.NoBlending,uniforms:{res:post.uniforms.res,u:post.uniforms.u},vertexShader:post.vertexShader,fragmentShader:`precision highp float;uniform vec2 res;uniform float u;in vec2 q;out vec4 o;
float hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return vn(p)*.5+vn(p*2.1)*.3+vn(p*4.3)*.2;}
void main(){vec2 px=q*res;o=vec4(vn(px/(26.*u)),vn(px/(26.*u)+40.),fb(px/(90.*u)),fb(px/(5.*u)));}`})));grain.children[0].frustumCulled=false;

// the only names on the map: Metro stations, the hospital, the ground, the two universities, and the sights
const LABELS=new Set(["St James' Park","Grey's Monument",...'Tyne Bridge|Millennium Bridge|Swing Bridge|High Level Bridge|Central Station|Monument Metro|Haymarket Metro|St James Metro|Manors Metro|Jesmond Metro|Gateshead Metro|Gateshead Stadium Metro|Royal Victoria Infirmary|Newcastle University|Northumbria University|Castle Keep|St Nicholas Cathedral|Theatre Royal|The Glasshouse|Baltic|Discovery Museum|Hancock Museum|Centre for Life|Civic Centre|Bessie Surtees House|The Guildhall|Town wall|Keelmen’s Hospital|Holy Jesus Hospital|Laing Art Gallery|Dunston Staiths'.split('|')]);
const cam=new T.PerspectiveCamera(40,1,3,7000),rig=cam.clone(),ctl=new OrbitControls(rig,ren.domElement);Object.assign(ctl,{enableDamping:true,dampingFactor:.09,screenSpacePanning:false,zoomToCursor:true,zoomSpeed:.85,rotateSpeed:.7,maxPolarAngle:1.5,minDistance:20,maxDistance:3000,autoRotate:!still,autoRotateSpeed:.18});
'''+tags+''',['Monument Metro',-468,66,-690],['Jesmond Metro',26,60,-1662],['Gateshead Metro',103,66,694],['Newcastle University',-567.3,85,-1220.8],['Northumbria University',-98,66,-1178]].filter(t=>LABELS.has(t[0])).map(([n,x,y,z])=>{const e=document.createElement('span');e.textContent=n;$('tags').append(e);return{e,p:V(x,y,z)}});
let show=true;$('names').onclick=()=>{show=!show;$('names').setAttribute('aria-pressed',show);$('tags').hidden=!show||tubes.on||buses.on};
'''+label+'''
const near=(o,dx,y,dz,ty=14)=>[V(o.position.x+dx,y,o.position.z+dz),V(o.position.x,ty,o.position.z)];
'''+re_.sub(r"'Quayside':\[V\([^)]*\),V\([^)]*\)\]","'Quayside':[V(118,24,-46),V(84,9,-134)]",views).replace("'Tyne Bridge':","'Guildhall':[V(-62,24,4),V(-108,9,-58)],'Law Courts':[V(205,24,-150),V(172,13,-208)],'Malmaison':[V(416,50,-222),V(366,17,-298)],'Trinity Square':[V(352,150,668),V(226,52,532)],'Trinity Steps':[V(350,60,553),V(313,45,567)],'Gateshead High Street':[V(318,56,490),V(338,42,570)],'The Central':[V(146,46,254),V(96,31,280)],'Gateshead Old Town Hall':[V(66,62,402),V(128,40,402)],'St Mary’s Gateshead':[V(66,48,140),V(120,28,98)],'Gateshead railway arches':[V(-150,120,560),V(-10,28,290)],'Leazes Terrace':[V(-845,92,-862),V(-915,64,-930)],'Camden Street slip':[V(40,92,-1070),V(84,42,-1190)],'Central Exchange':[V(-508,72,-492),V(-474,54,-562)],'Grainger Street':[V(-627,53,-283),V(-585,49,-372)],'Collingwood Street':[V(-530,43,-178),V(-470,40,-218)],'Mosley Street':[V(-364,40,-273),V(-300,33,-314)],'Side':[V(-150,20,-148),V(-200,16,-162)],'Clayton Street':[V(-688,60,-428),V(-632,51,-535)],'Bigg Market':[V(-574,57,-384),V(-512,46,-364)],'By the River Brew Co':[V(-62,18,90),V(-14,4,88)],'Bottle Bank':[V(-108,38,62),V(20,14,170)],'Centre for Life':[V(-922,58,-88),V(-955,44,-12)],'Life Science Centre':[V(-930,44,196),V(-938,40,110)],'Leazes Moor':[V(-1215,150,-1160),V(-1420,62,-1470)],'Helix':[V(-1142,122,-668),V(-1208,60,-578)],'Arthur’s Hill':[V(-1560,190,-640),V(-1930,62,-1010)],'St Mary’s Cathedral':[V(-748,66,-62),V(-846,69,-126)],'HMS Calliope':[V(392,24,-178),V(312,9,-76)],'St George’s Reserve Centre':[V(150,92,-1290),V(84,48,-1345)],'Northumberland Street':[V(-381.5,49.5,-728),V(-409,47.5,-806)],'Fenwick':[V(-387,54,-742),V(-411,52,-787)],'Blackett Street bridge':[V(-598,57,-679),V(-650,57,-686)],'Eldon Square entrance':[V(-429,51,-895),V(-443,50,-867)],'Marks and Spencer':[V(-428,52,-862),V(-450,51.5,-904)],'Monument Mall':[V(-490,62,-640),V(-459,54,-694)],'Tyne Bridge':",1)+'''let fly=null,free_=true,snap=true;
const go=n=>{const[p,t]=n=='Swing Bridge'&&cam.aspect<1?near(sw,46,125,-30,6):views[n],k=Math.max(1,Math.min(1.7,1.25/cam.aspect)),e=['On the deck','On the platform','Northumberland Street','Central Exchange','Grainger Street','Collingwood Street','Mosley Street','Side','Clayton Street','Bigg Market','In the pit','Dean Street arch','Station front','Central Station','Grey Street','Dean Street','Railway arches'].includes(n)||n.startsWith('Inside')?p.clone():t.clone().add(p.clone().sub(t).multiplyScalar(k));
for(const b of $('views').children)if(b.id!='bare')b.setAttribute('aria-pressed',b.textContent==n);
free_=true;if(still||!go.up){rig.position.copy(e);ctl.target.copy(t);go.up=1;snap=true}else fly={a:rig.position.clone(),b:e,c:ctl.target.clone(),d:t,k:0}};
// one button for each place with a label on the map, and two for the whole of it
{const same={'The Guildhall':'Guildhall','Central Station':'Station front','Haymarket Metro':'The Haymarket','St James Metro':'St James Metro and STACK',"St James' Park":"Inside St James' Park"};for(const{e,p}of tags){const n=e.textContent;views[n]=views[n]||views[same[n]]||[V(p.x+62,p.y+38,p.z+84),V(p.x,p.y-22,p.z)]}}
for(const n of['City centre',...LABELS,'From above']){if(!views[n])continue;const b=document.createElement('button');b.textContent=n;b.onclick=()=>{ctl.autoRotate=false;go(n)};$('views').append(b)}
ctl.addEventListener('start',()=>{ctl.autoRotate=false;fly=null;free_=false});
// touch works like a map: one finger drags the city, two fingers pinch to zoom, twist to turn, or slide together to tilt
const fingers=new Map,UP=V(0,1,0),slide=V(0,0,0);let two=null,tap={t:0,x:0,y:0},idle=0;ctl.touches={ONE:null,TWO:null};
const pick=(x,y)=>{const h=innerHeight,k=Math.tan(rig.fov*Math.PI/360);rig.updateMatrixWorld();const d=V((2*x/innerWidth-1)*k*rig.aspect,(1-2*(y+Math.min(60,h*.05))/h)*k,-1).applyQuaternion(rig.quaternion).normalize();if(d.y>-.14){d.y=0;d.normalize().multiplyScalar(.99);d.y=-.14}const t=Math.min((rig.position.y-ctl.target.y)/-d.y,ctl.getDistance()*5);return rig.position.clone().addScaledVector(d,Math.max(t,1))};
const move=(x,z)=>{const t=ctl.target;x=Math.min(X1-30,Math.max(X0+30,t.x+x))-t.x;z=Math.min(Z1-30,Math.max(Z0+30,t.z+z))-t.z;t.x+=x;t.z+=z;rig.position.x+=x;rig.position.z+=z};
const pair=()=>{const[a,b]=[...fingers.values()];return{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)||1,r:Math.atan2(b.y-a.y,b.x-a.x),a:{...a},b:{...b}}};
const wrap_=a=>Math.atan2(Math.sin(a),Math.cos(a));
{const el=ren.domElement,lift=e=>{if(!fingers.delete(e.pointerId))return;two=null;if(fingers.size==1){const f=[...fingers.values()][0];f.t=e.timeStamp;slide.set(0,0,0)}
if(!fingers.size){if(e.timeStamp-idle>70)slide.set(0,0,0);const q=e.timeStamp-tap.d0<260&&tap.still;if(q&&e.timeStamp-tap.t<340&&Math.hypot(e.clientX-tap.x,e.clientY-tap.y)<36){const g=pick(e.clientX,e.clientY),k=Math.max(.5,30/ctl.getDistance()),z=p=>p.clone().sub(g).multiplyScalar(k).add(g);slide.set(0,0,0);if(k<1)fly={a:rig.position.clone(),b:z(rig.position),c:ctl.target.clone(),d:z(ctl.target),k:.35,h:0};tap.t=0}else if(q)tap={t:e.timeStamp,x:e.clientX,y:e.clientY};else tap.t=0}};
el.addEventListener('pointerdown',e=>{if(e.pointerType!='touch')return;ctl.dispatchEvent({type:'start'});slide.set(0,0,0);tap.d0=fingers.size?0:e.timeStamp;tap.still=!fingers.size;fingers.set(e.pointerId,{x:e.clientX,y:e.clientY,t:e.timeStamp,X:e.clientX,Y:e.clientY});two=fingers.size==2?{...pair(),mode:'',turn:0}:null;if(two)two.s={...two}});
el.addEventListener('pointermove',e=>{const f=fingers.get(e.pointerId);if(!f)return;const px=f.x,py=f.y;f.x=e.clientX;f.y=e.clientY;if(Math.hypot(f.x-f.X,f.y-f.Y)>9)tap.still=false;
if(fingers.size==1){if(tap.still)return;const a=pick(px,py),b=pick(f.x,f.y).sub(a).negate(),l=b.length(),m=ctl.getDistance()*.6;if(l>m)b.multiplyScalar(m/l);move(b.x,b.z);const dt=Math.max(.004,(e.timeStamp-f.t)/1000);slide.lerp(b.divideScalar(dt).setY(0),.35);f.t=idle=e.timeStamp}
else if(fingers.size==2&&two){const n=pair(),s=two.s;if(!two.mode){const u=n.a.y-s.a.y,v=n.b.y-s.b.y,dd=Math.abs(n.d-s.d),dr=Math.abs(wrap_(n.r-s.r))*n.d;if(u*v>0&&Math.min(Math.abs(u),Math.abs(v))>9&&Math.abs(n.y-s.y)>1.4*Math.max(dd,dr,Math.abs(n.x-s.x)))two.mode='tilt';else if(Math.max(dd,dr,Math.abs(n.x-s.x))>12)two.mode='map';else return}
const t=ctl.target;if(two.mode=='tilt'){const o=rig.position.clone().sub(t),L=o.length(),p=Math.acos(Math.max(-1,Math.min(1,o.y/L))),P=Math.max(.05,Math.min(1.48,p-(n.y-two.y)*.0055)),h=Math.atan2(o.x,o.z);o.set(Math.sin(P)*Math.sin(h),Math.cos(P),Math.sin(P)*Math.cos(h)).multiplyScalar(L);rig.position.copy(t).add(o)}
else{const a=pick(two.x,two.y),b=pick(n.x,n.y);move(a.x-b.x,a.z-b.z);rig.lookAt(t);const g=pick(n.x,n.y),L=ctl.getDistance(),k=Math.max(20,Math.min(3000,L*two.d/n.d))/L;for(const p of[rig.position,t])p.sub(g).multiplyScalar(k).add(g);
const q=wrap_(n.r-two.r);two.turn+=q;if(two.free||Math.abs(two.turn)>.1){two.free=true;for(const p of[rig.position,t])p.sub(g).applyAxisAngle(UP,q).add(g)}move(0,0)}
rig.lookAt(t);Object.assign(two,n)}});
for(const k of['pointerup','pointercancel'])addEventListener(k,lift)}
const hand=dt=>{if(!fingers.size&&slide.lengthSq()>.05){move(slide.x*dt,slide.z*dt);slide.multiplyScalar(Math.exp(-dt*4.5))}
if(touch&&!free_&&!fly){const t=ctl.target,g=Math.max(ground2(t.x,t.z),0)+1.5,y=(g-t.y)*(1-Math.exp(-dt*2.5));t.y+=y;rig.position.y+=y}};
if(touch)document.querySelector('header p').textContent='Drag to move, pinch to zoom, twist to turn. Slide two fingers up or down to tilt.';else document.querySelector('header p').textContent='Drag to turn, right-drag to move, scroll to zoom.';
// steer: keep the hand's camera above the land and outside buildings, then let the picture catch up
const gaze=V(0,0,0),arrow=V(0,0,0),dir=V(0,0,0);let arm=1,hop=0,ex=0,ez=0;
const over=p=>Math.max(ground2(p.x,p.z),.3)+3;
const steer=dt=>{const t=ctl.target;t.x=Math.min(X1-30,Math.max(X0+30,t.x));t.z=Math.min(Z1-30,Math.max(Z0+30,t.z));
if(!free_){const g=Math.max(ground2(t.x,t.z),0)+1.5;if(t.y<g)t.y+=(g-t.y)*(1-Math.exp(-dt*8));let m=over(rig.position);const r=roof(rig.position.x,rig.position.z);if(r>rig.position.y-3)m=Math.max(m,r+3);if(rig.position.y<m)rig.position.y+=(m-rig.position.y)*(1-Math.exp(-dt*10));rig.updateMatrixWorld()}
arrow.copy(rig.position).sub(t);const L=arrow.length()||1;arrow.divideScalar(L);
if(snap||still){gaze.copy(t);dir.copy(arrow);arm=L;snap=false}else{const k=1-Math.exp(-dt*(fly?14:fingers.size?26:12));gaze.lerp(t,k);dir.lerp(arrow,k).normalize();arm*=Math.pow(L/arm,k)}
cam.position.copy(gaze).addScaledVector(dir,arm);if(!free_){cam.position.y=Math.max(cam.position.y,over(cam.position)-1.2);
const e=cam.position,vx=(e.x-ex)/(dt||1),vz=(e.z-ez)/(dt||1);ex=e.x;ez=e.z;let w=0;if(Math.hypot(vx,vz)<900)for(const s of[0,.12,.25,.4]){const r=roof(e.x+vx*s,e.z+vz*s);if(r>e.y-2)w=Math.max(w,r+2.5-e.y)}hop+=(w-hop)*(1-Math.exp(-dt*(w>hop?14:2.5)));e.y+=hop}else hop=0;cam.lookAt(gaze);const n=Math.max(.6,Math.min(3,arm*.03));if(Math.abs(n-cam.near)>.08){cam.near=n;cam.updateProjectionMatrix()}};
'''+metro+'''
const mv={tilt:[mb.userData.move,'x',.7],swing:[sw.userData.move,'y',Math.PI/2]},want={tilt:0,swing:0};
for(const k in mv)$(k).onclick=()=>{want[k]^=1;$(k).setAttribute('aria-pressed',!!want[k]);if(still&&want.swing){shut=true;for(const f of fleet)for(const c of f.c)while(onSpan(c))Object.assign(c,start(),{q:null,i:0});drive(0)}};
let life=true;$('life').onclick=()=>{life=!life;$('life').setAttribute('aria-pressed',life);for(const f of[...fleet,...stock])f.o.visible=life};
const light=n=>{document.documentElement.classList.toggle('night',n);$('night').setAttribute('aria-pressed',n);pal.value=n?EVE:DAY};
// a clear view: every menu and label goes, and one small button (or the H key) brings them back
const bare=v=>{document.body.classList.toggle('bare',v);$('back').hidden=!v;$(v?'back':'bare').focus({preventScroll:true})};$('bare').onclick=()=>bare(true);$('back').onclick=()=>bare(false);
addEventListener('keydown',e=>{if(e.key.toLowerCase()=='h'&&!e.ctrlKey&&!e.metaKey&&!e.altKey)bare(!document.body.classList.contains('bare'))});
$('night').onclick=()=>light(!document.documentElement.classList.contains('night'));{const t=document.documentElement.dataset.theme;light(t?t=='dark':matchMedia('(prefers-color-scheme:dark)').matches)}
// always drawn sharp when the view is still; only while it is being moved, and only on a machine that needs it, a little lighter
const TIERS=[[1,1],[.86,.92],[.75,.84],[.66,.74],[.58,.65]];let tier=0,moving=false,rest=1;
const dpr=()=>Math.min(devicePixelRatio,touch?1.5:2)*(moving?Math.min(rest,TIERS[tier][0],Math.sqrt(3e6/(innerWidth*innerHeight))/Math.min(devicePixelRatio,touch?1.5:2)):rest);
const size=()=>{const w=innerWidth,h=innerHeight,d=dpr();ren.setPixelRatio(d);ren.setSize(w,h);R.setSize(Math.round(w*d),Math.round(h*d));post.uniforms.res.value.set(Math.round(w*d),Math.round(h*d));post.uniforms.u.value=d*(h>900?1.12:1);paperT.setSize(Math.round(w*d),Math.round(h*d));ren.setRenderTarget(paperT);ren.render(grain,flat);ren.setRenderTarget(null);rig.aspect=cam.aspect=w/h;cam.setViewOffset(w,h,0,Math.min(60,h*.05),w,h);cam.updateProjectionMatrix()};
const sz_=()=>{lodK=moving?TIERS[tier][1]:1;if(Math.round(innerWidth*dpr())!=R.width)size()};addEventListener('resize',size);size();go('City centre');
const ck=new T.Clock;
// while the view is still, the city is drawn once and kept; only traffic, trains and people are drawn again on top of it
const HS=new T.WebGLRenderTarget(4,4,{count:2,type:T.HalfFloatType,minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthTexture:new T.DepthTexture(4,4,T.UnsignedIntType)});HS.textures[0].type=T.UnsignedByteType;
const copy=new T.Scene;copy.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({glslVersion:T.GLSL3,depthFunc:T.AlwaysDepth,blending:T.NoBlending,uniforms:{A:{value:HS.textures[0]},G:{value:HS.textures[1]},Z:{value:HS.depthTexture}},vertexShader:post.vertexShader,fragmentShader:'precision highp float;uniform sampler2D A,G;uniform highp sampler2D Z;in vec2 q;layout(location=0) out vec4 a;layout(location=1) out vec4 g;void main(){ivec2 p=ivec2(gl_FragCoord.xy);a=texelFetch(A,p,0);g=texelFetch(G,p,0);gl_FragDepth=texelFetch(Z,p,0).r;}'})));copy.children[0].frustumCulled=false;
for(const o of[...fleet,...stock].map(f=>f.o).concat(Object.values(mv).map(m=>m[0])))o.traverse(m=>m.layers.set(1));sc.traverse(m=>{if(m.material==walk||m.material==puff)m.layers.set(1)});
let kept='',held=false,redraw=0;ren.autoClear=false;const seen_=new Float64Array(33);
const draw_=()=>{ren.autoClear=false;let same=true;const E=cam.matrixWorld.elements,P=cam.projectionMatrix.elements;for(let i=0;i<32;i++){const v=i<16?E[i]:P[i-16];if(Math.abs(v-seen_[i])>1e-7*Math.max(1,Math.abs(v)))same=false;seen_[i]=v}
const k=[R.width,R.height,pal.value===EVE,U.look.value,lodK].join();if(k!=kept){kept=k;same=false}if(!same)held=false;ren.setClearColor(0,0);
if(same&&!held){if(HS.width!=R.width||HS.height!=R.height)HS.setSize(R.width,R.height);ren.setRenderTarget(HS);ren.clear();cam.layers.set(0);ren.render(sc,cam);held=true}
ren.setRenderTarget(R);ren.clear();if(held){ren.render(copy,flat);cam.layers.set(1)}else{cam.layers.set(0);cam.layers.enable(1)}ren.render(sc,cam);cam.layers.set(0);cam.layers.enable(1);window.__info=ren.info.render.triangles;window.__held=held};
// the shaky pencil belongs to the paper, so buildings seem to ripple as they pass behind it: ease it to about a third while the view moves, back to full when it rests
const wp=V(0,0,0),wd=V(0,0,0),wn=V(0,0,0);const steady=dt=>{cam.getWorldDirection(wn);const s=(wn.distanceTo(wd)+cam.position.distanceTo(wp)/Math.max(20,cam.position.distanceTo(ctl.target)))/Math.max(dt,.004),k=Math.min(1,s/.09),w=post.uniforms.wob,to=1-.68*k*(2-k);wd.copy(wn);wp.copy(cam.position);w.value+=(to-w.value)*(still?1:1-Math.exp(-dt*(to<w.value?12:2.6)))};
function frame(step){const dt=step??Math.min(.1,ck.getDelta());ctl.dampingFactor=1-Math.exp(-dt*7);hand(dt);
if(fly){fly.k=Math.min(1,fly.k+dt/1.6);const s=fly.k*fly.k*(3-2*fly.k);rig.position.lerpVectors(fly.a,fly.b,s);rig.position.y+=Math.sin(Math.PI*s)*(fly.h??30);ctl.target.lerpVectors(fly.c,fly.d,s);if(fly.k==1)fly=null}
shut=!!want.swing||sw.userData.move.rotation.y>.004;for(const k in mv){if(k=='swing'&&want.swing&&life&&!still&&fleet.some(f=>f.c.some(c=>onSpan(c,45))))continue;const[o,ax,m]=mv[k],d=want[k]*m-o.rotation[ax];if(Math.abs(d)>1e-4)o.rotation[ax]+=still?d:Math.sign(d)*Math.min(Math.abs(d),dt*m/5)}
if(!still){clock.value+=dt;if(life){drive(dt);rolling(dt)}}ctl.update(dt);steer(dt);post.uniforms.far.value=Math.max(170,cam.position.distanceTo(ctl.target));
thin();cam.updateMatrixWorld();steady(dt);draw_();ren.setRenderTarget(null);ren.render(quad,flat);label();tubes.draw(dt);buses.draw(dt);streets.draw()}
window.__sc=sc;window.__t={sc_:sc,post,lod,thin,herds,solid,stands,glide:dt=>{ctl.update(dt);steer(dt)},onSpan,span_,frame,cam:rig,eye:cam,ground2,roof,ctl,release:()=>{free_=false},ren,go,want,mv,drive,clock,fleet,lanes,trains,rolling,stock};
$('msg').remove();// watch the clock while the view moves: if frames come slowly draw a little less next time, and try for more again after a smooth spell
const setTier=n=>{n=Math.max(0,Math.min(TIERS.length-1,n));if(n==tier)return;tier=n;if(moving)lodK=TIERS[tier][1];if(moving)size()};
let last=0,gaps=[],slow=[],calm=0,skip=30,lid_=0,was=0,cap=0,quiet=0;const mid_=a=>a.sort((a,b)=>a-b)[a.length>>1],eyeP=V(0,0,0),eyeD=V(0,0,0),eyeN=V(0,0,0);
const pace=(now,go_)=>{const g=now-last;last=now;if(go_){quiet=0;if(!moving){moving=true;sz_();skip=Math.max(skip,3)}}else if(moving&&(quiet+=g)>260){moving=false;sz_();skip=6;slow=[]}
if(g>600||g<=0){skip=6;return}if(skip-->0)return;
if(!moving){if(slow.length<24){slow.push(g);if(slow.length==24){const m=mid_(slow);if(m>24)ctl.autoRotate=false;if(m>95&&rest==1){rest=.8;size()}}}return}
gaps.push(g);if(gaps.length<(g>60?8:24))return;const m=mid_(gaps);gaps=[];
// some screens and battery savers hold everything to a fixed rate: if drawing less made no difference, go back to drawing well
if(tier>=2&&was&&m>was*.93&&m<45){cap=m*1.2;was=0;lid_=0;setTier(0);skip=6;return}
if(m>Math.max(23,cap)&&tier<TIERS.length-1){if(!tier)was=m;if(calm<0)lid_=tier+1;calm=0;setTier(tier+(m>42?2:1));skip=5}else if(m<Math.max(18.5,cap&&cap*.6)){if(++calm>10&&tier>lid_){calm=-6;setTier(tier-1);skip=5}}else calm=Math.min(calm,0)};
const stirring=()=>{cam.getWorldDirection(eyeN);const L=Math.max(20,cam.position.distanceTo(ctl.target)),m=!!fly||fingers.size>0||(!ctl.autoRotate&&(cam.position.distanceTo(eyeP)>L*.0012||eyeN.distanceTo(eyeD)>.0012));eyeP.copy(cam.position);eyeD.copy(eyeN);return m};
Object.assign(window.__t,{setTier,pace,stirring,tier:()=>tier,scale:()=>dpr()});
{const gl=ren.getContext(),x=gl.getExtension('WEBGL_debug_renderer_info'),n=String(gl.getParameter(x?x.UNMASKED_RENDERER_WEBGL:gl.RENDERER));if(/swiftshader|llvmpipe|softpipe|basic render|software/i.test(n)&&!window.__hold){const p=document.createElement('p');p.textContent='Your browser is drawing this without the graphics card, so it will be slow. Turning on “graphics acceleration” in the browser’s settings should fix it.';p.style.maxWidth='34em';document.querySelector('header').append(p)}}
if(!window.__hold)ren.setAnimationLoop(t=>{pace(t,stirring());frame()});
}
</script></body></html>
'''
i_=page.index('function redheugh(b){');j_=page.index('g.add(K.mesh(pale),R.mesh(road));return g}',i_)+len('g.add(K.mesh(pale),R.mesh(road));return g}')
page=page[:i_]+open('redh.js').read()+page[j_:]
open('site/index.html','w').write(page)

import os
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
for n in('ground','ground2','ground3'):
    a,b=f'site/{n}.png',f'site/{n}.webp'
    if not os.path.exists(b) or os.path.getmtime(a)>os.path.getmtime(b): Image.open(a).convert('RGB').save(b,lossless=True,quality=60,method=4)
