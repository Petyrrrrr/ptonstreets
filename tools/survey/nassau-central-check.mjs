// KartaView 2069430, 3 January 2020. These are manually identified
// landmarks in the supplied 1280 × 956 frames. Their original resolution
// is important. The shared lens and four-parameter poses are visual fits
// to these features and adjacent frames, not a second independent survey.
import assert from 'node:assert/strict';

export const centralPhotos=[
 {
  frame:'E29',pose:[-34.408,3.876,-1.58449,.01518],
  pixels:{
   pyneWest:[165,251],pyneGable0:[276,304],pyneGable1:[317,322],
   pyneGable2:[351,337],pyneGable3:[375,346]
  }
 },
 {
  frame:'E35',pose:[32.061,4.538,-1.46673,.00705],
  pixels:{
   tacoriaRidge:[52,110],tacoriaLeft:[184,233],tacoriaPeak:[239,195],
   tacoriaRight:[281,276],tacoriaSign:[187,431],universityCornice:[349,319],
   universityStore:[348,452],booksCupola:[357,321],booksChimney:[413,365],
   booksCornice:[470,436],tulaneCorner:[509,452]
  }
 },
 {
  frame:'E36',pose:[48.768,3.886,-1.54264,-.00711],
  pixels:{
   universityCornice:[48,189],universityStore:[54,409],booksCupola:[129,225],
   booksChimney:[247,306],booksCornice:[320,398],booksStore:[318,444],
   tulaneCorner:[386,438]
  }
 }
];

export function checkCentral(T,landmarks,height){
 const w=1280,h=956,camera=new T.PerspectiveCamera(55.821,w/h,.052,490);
 for(const {frame,pose:[x,z,yaw,pitch],pixels} of centralPhotos){
   camera.position.set(x,1.801,z);
   camera.rotation.set(pitch,yaw,0,'YXZ');
   camera.updateMatrixWorld();
   const errors=[];
   for(const [key,[u,v]] of Object.entries(pixels)){
     assert.ok(landmarks[key],frame+' is missing '+key);
     const p=new T.Vector3(...landmarks[key]).project(camera);
     const error=Math.hypot((1+p.x)*w/2-u,(1-p.y)*h/2-v);
     assert.ok(Math.abs(p.z)<1&&error<=25,frame+' '+key+' deviates by '+error.toFixed(1)+' px');
     errors.push(error)
   }
   console.log(frame,errors.length,'central Nassau points, max residual',Math.max(...errors).toFixed(1),'px')
 }
 // Street View checks use the review camera at its stationary height
 // and a vertical field of view. These bearings are visual estimates
 // in a 1280 × 720 frame, separate from the KartaView camera above.
 const {gardenThreshold:gate,gardenApproach:entry,gardenCounter:counter}=landmarks;
 assert.ok(Math.abs(counter[1]-gate[1]-1.09)<.01,'Garden Theatre counter height');
 assert.ok(Math.abs((entry[2]-gate[2])/(gate[1]-entry[1])-17)<.1,'Garden Theatre east slope');
 const auditorium=[212.563,-45.49],garage=[214.101,-74.584],lobby=[217.395,-24.737];
 // Four jambs in a June 2026 oblique view of 53 North Tulane.
 // Scale horizontal pixel offsets from a 1187 × 1208 frame to 1280 × 720
 // using the same vertical field of view. See evidence/tulane-north.md.
 const jamb=u=>.5+(u-1187/2)*(720/1208)/1280;
 const pair=[150.76,-217.14];
 // June 2026 on Wiggins. The two gates are also checked from the
 // corner at Sylvia Beach Way. See evidence/wiggins-west.md for the
 // 1187 × 1209 view sizes and the estimated common concrete datum.
 const u=x=>.5+(x-1187/2)*(720/1209)/1280,v=y=>y*720/1209;
 const concrete=[121.1,-241.88],blueHouse=[118.65,-264.97];
 let count=0,worst=0;
 for(const [x,z,heading,pitch,fov,targets] of [
   [101.94,-270.15,340,5,90,[
     ['wigginsWestL',u(770)],['wigginsWestR',u(896)],
     ['wigginsStoneL',u(843)],['wigginsStoneR',u(1086)]
   ]],
   [121.673,-277.072,298,-3,88,[
     ['wigginsWestL',u(343)],['wigginsWestR',u(423)],
     ['wigginsEastL',u(853)],['wigginsEastR',u(1143)],
     ['wigginsSlab0',u(550)],['wigginsSlab1',u(637)]
   ]],
   [121.673,-277.072,158,8,87,[
     ['wigginsBlue0',u(587),undefined,blueHouse],['wigginsBlue1',u(755),undefined,blueHouse],
     ['wigginsBlue2',u(919),undefined,blueHouse]
   ]],
   [101.882,-256.356,90,0,90,[
     ['wigginsSylviaN',u(442),v(545),concrete],['wigginsSylviaS',u(1061),v(557),concrete]
   ]],
   [137.575,-232.377,295,0,75,[
     ['wigginsTulaneS',u(535),v(397),concrete],['wigginsTulaneN',u(782),v(467),concrete]
   ]],
   [29.395,-268.97,175,18,84,[
     ['sandsPier0',u(10)],['sandsPier1',u(300)],['sandsPier2',u(743)],
     ['sandsSash3',u(251)],['sandsSash4',u(494)],['sandsSash5',u(674)]
   ]],
   [136.62,-223.75,90,13,82,[
     ['tulaneNorthL',jamb(508),undefined,pair],['tulaneNorthR',jamb(621),undefined,pair],
     ['tulaneSouthL',jamb(671),undefined,pair],['tulaneSouthR',jamb(762),undefined,pair]
   ]],
   [365.596,2.614,340,6,63,[
     ['citizensSign',884/1280,411,[369.025,-10.43]],
     ['mediterraneanSign',519/1280,411,[369.025,-10.43]],
     ['office182West',979/1280,411,[369.025,-10.43]],
     ['office182East',1206/1280,411,[369.025,-10.43]]
   ]],
   [365.596,2.614,349,2,42,[
     ['citizensSign',865/1280,365,[369.025,-10.43]],
     ['mediterraneanSign',297/1280,365,[369.025,-10.43]]
   ]],
   [386.122,2.644,285,3,56,[
     ['office182West',753/1280,393,[369.025,-10.43]],
     ['office182East',958/1280,393,[369.025,-10.43]]
   ]],
   [386.122,2.644,340,5,60,[
     ['formerBankRidge',721/1280,110,[388.172,-13.26]],
     ['formerBankLouver',721/1280,180,[388.172,-13.26]],
     ['formerBankArchL',651/1280,235,[388.172,-13.26]],
     ['formerBankArchR',790/1280,235,[388.172,-13.26]],
     ['formerBankWindowL',665/1280,260,[388.172,-13.26]],
     ['formerBankWindowR',779/1280,357,[388.172,-13.26]],
     ['formerBankAddress',522/1280,415,[388.172,-13.26]]
   ]],
   [406.791,2.616,305,5,52,[
     ['formerBankEave',272/1280,380,[388.172,-13.26]],
     ['formerBankRidge',440/1280,171,[388.172,-13.26]],
     ['formerBankPost0',672/1280],['formerBankPost1',733/1280],
     ['formerBankDormer',749/1280,253,[388.172,-13.26]]
   ]],
   [84.375,-142.096,340,6,80,[
     ['hinksonCanopy3',141/1280,411,'local'],['hinksonCanopy4',348/1280,411,'local'],
     ['hinksonCanopy5',575/1280,411,'local'],['hinksonCanopy6',797/1280,411,'local'],
     ['EXITSpringL',927/1280,381,[90.531,-148.211]],['EXITSpringR',1260/1280,381,[90.531,-148.211]]
   ]],
   [104.211,-142.285,160,8,84,[
     ['marketButcherEast',548/1280,380,[100.967,-134.087]],
     ['marketButcherWest',809/1280,380,[100.967,-134.087]],
     ['marketPizzaEast',837/1280,380,[100.967,-134.087]],
     ['marketPizzaWest',1236/1280,380,[100.967,-134.087]],
     ['springTripleEast',592/1280,180,[94.731,-133.674]],
     ['springTripleWest',724/1280,249,[94.731,-133.674]],
     ['springDoubleEast',838/1280,106,[94.731,-133.674]],
     ['springDoubleWest',925/1280,44,[94.731,-133.674]]
   ]],
   [118.053,-106.007,250,6,90,[
     ['tulaneBayLeft',298/1280,376,[110.184,-100.14]],
     ['tulaneBayRight',445/1280,376,[110.184,-100.14]],
     ['tulaneService',493/1280,390,[110.184,-100.14]],
     ['tulaneBand',543/1280,346,[111.562,-109.682]],
     ['tulaneRailSouth',583/1280,246,[111.562,-109.682]],
     ['tulaneRailNorth',1245/1280,305,[111.562,-109.682]],
     ['tulaneAwningL0',942/1280,401,[111.562,-109.682]],
     ['tulaneAwningR0',1214/1280,401,[111.562,-109.682]]
   ]],
   [118.053,-106.007,70,6,90,[
     ['springMansardEdge',545/1280],['springReturn',604/1280]
   ]],
   [118.053,-106.007,70,6,69,[
     ['lincolnPairL',966/1280],['lincolnPairR',1073/1280],
     ['lincolnSingleL',1115/1280],['lincolnSingleR',1217/1280],
     ['lincolnEast',1045/1280],['lincolnMiddle',1077/1280],
     ['lincolnWest',1218/1280,402,[134.76,-90.88]]
   ]],
   [118.216,-126.575,230,6,81,[
     ['tulaneAwningL0',196/1280,376,[111.562,-109.682]],
     ['tulaneAwningR0',348/1280,376,[111.562,-109.682]],
     ['tulaneAwningL1',380/1280,372,[111.562,-109.682]],
     ['tulaneAwningR1',579/1280,372,[111.562,-109.682]],
     ['tulaneAwningL2',684/1280,356,[111.562,-109.682]],
     ['tulaneAwningR2',1094/1280,356,[111.562,-109.682]]
   ]],
   [118.216,-126.575,284,4,44,[
     ['marketCanopyLeft',493/1280,120,[111.115,-131.3215]],
     ['marketCanopyRight',752/1280,202,[111.115,-131.3215]],
     ['marketArchLeft',618/1280,363,[111.115,-131.3215]],
     ['marketArchPeak',650/1280,297,[111.115,-131.3215]],
     ['marketArchRight',682/1280,363,[111.115,-131.3215]],
     ['marketFlagTop',722/1280,251,[111.115,-131.3215]],
     ['marketFlagTip',691/1280,372,[111.115,-131.3215]]
   ]],
   [104.211,-142.285,293,6,74,[
     ['EXITSpringL',437/1280],['EXITSpringR',496/1280],
     ['ENTRYSpringL',525/1280],['ENTRYSpringR',649/1280],
     ['springSlabWest',691/1280,340,[101.437,-148.211]],
     ['springSlabEast',1079/1280,389,[101.437,-148.211]],['springStairSign',756/1280]
   ]],
   [104.211,-142.285,311,11,69,[
     ['springSlabWest',486/1280,384,[101.437,-148.211]],
     ['springSlabEast',881/1280,441,[101.437,-148.211]]
   ]],
   [218.627,5.597,337,6,42,[
     ['gardenGable',540/1280,280,auditorium],['gardenVent',547/1280,252,auditorium],
     ['gardenWindowHead',505/1280,327,auditorium],['gardenWindowSill',570/1280,384,auditorium],
     ['gardenLobby',649/1280,382,lobby],['gardenCanopyLeft',539/1280,420,lobby],
     ['gardenCanopyRight',764/1280,420,lobby],['gardenReaderWest',585/1280,424,lobby],
     ['gardenReaderEast',713/1280,445,lobby],['gardenDoorWest',557/1280,472,lobby],
     ['gardenDoorEast',747/1280,546,lobby],['gardenPosterWest',516/1280,501,lobby],
     ['gardenBedWest',441/1280,550,'local']
   ]],
   [209.193,5.287,3,5,47,[
     ['gardenGable',372/1280,265,auditorium],['gardenWindowHead',338/1280,312,auditorium],
     ['gardenWindowSill',402/1280,369,auditorium],['gardenLobby',539/1280,371,lobby],
     ['gardenReaderWest',483/1280,407,lobby],['gardenReaderEast',590/1280,425,lobby],
     ['gardenDoorWest',445/1280,446,lobby],['gardenDoorEast',599/1280,513,lobby],
     ['gardenPosterWest',418/1280,477,lobby],['gardenPosterEast',642/1280,472,lobby],
     ['gardenBedWest',475/1280,522,'local'],['gardenBedEast',671/1280,503,'local']
   ]],
   [231.143,-78.321,222,6,49,[
     ['theatreBlindArch',167/1280,214,auditorium],
     ['theatreDeckSouth',359/1280,187,auditorium],['theatreDeckNorth',489/1280,161,auditorium],
     ['theatreDeckWest',596/1280,201,auditorium],
     ['theatreLampEast',304/1280,387,auditorium],['theatreLampWest',560/1280,391,auditorium],
     ['vandeventerGarageSouth',782/1280],['vandeventerGarageNorth',945/1280]
   ]],
   [231.143,-78.321,250,6,90,[
     ['vandeventerGarageSouth',527/1280,389,garage],
     ['vandeventerGarageNorth',593/1280,389,garage],
     ['garageTreeSouth',509/1280],['garageTreeNorth',611/1280]
   ]],
   [231.474,-66.684,250,6,90,[
     ['vandeventerGarageSouth',773/1280],['vandeventerGarageNorth',835/1280],
     ['theatreSideDoor',290/1280],['theatreBlindArch',433/1280,245,auditorium],
     ['theatreBaseEnd',448/1280],['theatreDeckSouth',504/1280,250,auditorium],
     ['theatreDeckNorth',612/1280,250,auditorium]
   ]],
   [231.143,-78.321,70,6,90,[
     ['galleryNorth',480/1280,318],['gallerySouth',648/1280,374]
   ]],
   [179.14,4.96,160,4,89,[
     ['firestoneSteps',.42],['firestonePlaque',.45],
     ['firestoneStepLeft',485/1280],['firestoneStepRight',582/1280],
     ['firestoneTree13',465/1280],['firestoneTree12',643/1280],
     ['firestoneTree11',816/1280],['firestoneTree10',981/1280],['firestoneTree9',1162/1280]
   ]],
   [179.14,4.96,168,4,42,[
     ['firestoneTabletLeft',327/1280,439,'local'],['firestoneTabletRight',414/1280,500,'local'],
     ['firestoneBench',687/1280]
   ]],
   [417.108,2.624,160,2,90,[
     ['artsOpen',.54],['artsOak3',.03],['artsOak2',.31],['artsOak1',.79]
   ]],
   [447.736,2.844,160,3,90,[
     ['artsClosed',.71],['artsClosedEast',833/1280],['artsClosedWest',963/1280],
     ['artsOak3',1037/1280],['artsOak4',575/1280],['artsOak5',189/1280],
     ['artsStair',695/1280],['artsWestShaft',664/1280],['artsEastShaft',727/1280]
   ]],
   [488.316,3.041,176,8,84,[['nassau195',.53]]],
   [4.071,-218.044,70,6,90,[
     ...[56,178,293,410,530,650,770,891].map((x,i)=>['libraryPier'+(i+3),x/1280,455]),
     ['libraryDoorPier',1049/1280,455],['libraryDoorNorth',920/1280],['libraryDoorSouth',1045/1280],
     ['libraryTree0',208/1280],['libraryTree1',576/1280],['libraryPoster',811/1280]
   ]],
   // The June 2026 view back from the crossing at 54 Witherspoon.
   // Check the two bands independently of the closer entrance view.
   [2.404,-184.78,54,6,90,[
     ['libraryCornerPier',363/1280,444],['libraryCornerBelt',374/1280,296],
     ['libraryCornerCornice',381/1280,197],['libraryReturn',480/1280,434],
     ['libraryRoofEdge',485/1280,242],['plazaCurbNorth',484/1280,480],['plazaCurbSouth',900/1280,505]
   ]],
   [13.744,-498.048,70,6,90,[
     ['hunanNorth',397/1280],['hunanSouth',687/1280],
     ['shirleyGarageEast',843/1280],['shirleyGarageWest',938/1280]
   ]],
   [13.744,-498.048,160,4,90,[['shirleyGarageWest',195/1280],['shirleyCorner',409/1280]]],
   [21.799,-812.832,70,6,90,[['avalonArch',.5],['avalonSteel',.5]]],
   [22.628,-890.973,91,11,65,[
     ['meetingHouseLeft',404/1280,233,[42.943,-884.742]],
     ['meetingHouseRight',768/1280,275,[42.943,-884.742]],
     ['meetingHouse',706/1280,405,[42.943,-884.742]]
   ]],
   [22.628,-890.973,43,10,72,[
     ['henryLeft',428/1280,298,[44.569,-906.962]],['henryRight',756/1280,233,[44.569,-906.962]]
   ]],
   [30.1,-966.324,70,6,90,[['henryStudio',697.5/1280]]],
   [156.084,-931.641,160,6,88,[
     ['henryGarageEast',324/1280,293,[156.084,-914.748]],
     ['henryGarageWest',868/1280,293,[156.084,-914.748]],
     ['henryGarageBase',335/1280,439,[156.084,-914.748]],
     ['henryGarageSill',891/1280,365,[156.084,-914.748]]
   ]],
   [96.95,-933.363,114,5,80,[
     ['albertParapet',819/1280,286,[156.084,-914.748]],['albertEnd',974/1280],
     ['albertTree',705/1280],['albertPurple',800/1280,388,'local'],['albertWhite',860/1280,370,'local']
   ]],
   [31.419,-1008.132,70,6,90,[
     ['balconyNorth',115/1280],['balconySouth',340/1280],
     ['gambrelNorth',826/1280],['gambrelSouth',1068/1280]
   ]],
   [31.419,-1008.132,250,6,90,[
     ['johnSycamore0',204/1280],['johnSycamore1',520/1280],['johnSycamore2',854/1280]
   ]],
   [32.132,-1028.775,70,6,90,[
     ['balconyNorth',586/1280,308],['balconySouth',798/1280,308],['balconyPeak',685/1280,237],
     ['johnPorchNorth',258/1280,394],['johnPorchSouth',512/1280,394],['johnHouseSouth',555/1280]
   ]],
   [32.132,-1028.775,250,6,90,[['johnSycamore3',402/1280]]],
   [30.572,-1082.453,70,6,90,[
     ['grayNorth',240/1280],['graySouth',448/1280],
     ['schoolDoorNorth',511/1280],['schoolDoorSouth',634/1280],
     ['creamNorth',726/1280],['creamSouth',940/1280]
   ]],
   [30.572,-1082.453,250,6,90,[
     ['schoolWingSouth',562/1280,382],['schoolWingNorth',746/1280,382],['schoolClerestory',732/1280,372],
     ['schoolGardenSouth',559/1280,405],['schoolGardenNorth',786/1280,405],
     ['schoolGardenSign',747/1280,397],['schoolShed',811/1280,402]
   ]],
   [33.119,-1144.981,70,5,90,[
     ['contesGable',609/1280,345],['contesSignLeft',426/1280,378],['contesSignRight',507/1280,383]
   ]],
   [33.775,-1160.077,86,4,43,[
     ['contesGable',914/1280,302],['contesSignLeft',477/1280,377],
     ['contesSignRight',689/1280,389],['contesOldEntry',530/1280]
   ]],
   [33.775,-1160.077,102,5,48,[
     ['contesGable',643/1280,334],['contesSignLeft',246/1280,362],['contesSignRight',447/1280,395]
   ]],
   [35.072,-1189.955,88,5,30,[
     ['tigerNorth',364/1280,134],['tigerSouth',982/1280,172],
     ['tigerClock',666/1280,377],['tigerGarage',874/1280,377]
   ]],
   [35.072,-1189.955,62,5,26,[
     ['proNorth',272/1280,192],['proSouth',1032/1280],['proLetters',565/1280,386]
   ]],
   [36.476,-1215.456,70,5,90,[
     ['fireDoor0Left',518/1280,370],['fireDoor0Right',581/1280,435],
     ['fireDoor1Left',594/1280,370],['fireDoor1Right',658/1280,435],
     ['fireDoor2Left',671/1280,370],['fireDoor2Right',735/1280,435],
     ['fireDoor3Left',747/1280,370],['fireDoor3Right',817/1280,435],
     ['fireHouseTitle',660/1280,347],['fireTowerLeft',434/1280],
     ['fireTowerGlass',470/1280,324],['fireHydrant',994/1280,446],['fireFlag',739/1280,238]
   ]],
   [36.476,-1215.456,250,5,90,[
     ['parkCharger0',425/1280,462],['parkCharger1',570/1280,462],['parkCharger2',708/1280,462],
     ['parkBin',877/1280,484],['parkRack0',969/1280,488],['parkRack4',1115/1280,488]
   ]],
   [39.468,-1275.436,70,5,90,[
     ['valleyPeak',655/1280,278],['valleyArch',655/1280,342],
     ['valleyFlag',694/1280,256],['valleySecond',918/1280,350]
   ]],
   [39.468,-1275.436,70,6,53,[
     ['valleyPeak',669/1280,207],['valleyLouvre',665/1280,249],['valleyArch',671/1280,326],
     ['valleyFlag',749/1280,163],['valleySecond',1195/1280,353]
   ]],
   [39.468,-1275.436,250,5,90,[
     ['hallLowerSouth',541/1280,468],['hallLowerNorth',760/1280,468],
     ['hallUpperSouth',558/1280,424],['hallUpperNorth',734/1280,424],['hallBin',476/1280,580]
   ]],
   [39.468,-1275.436,250,7,54,[['hallFront',662/1280,460]]],
   [57.217,-1342.605,70,5,90,[['valleyBusNorth',1008/1280],['valleyBusSouth',1170/1280]]],
   [57.217,-1342.605,70,6,64,[['valleyLawnSign',750/1280]]],
   [57.217,-1342.605,319,6,49,[
     ['rescueCapWest',270/1280,330],['rescueCapEast',678/1280,311],
     ['rescueLeft0',320/1280,417],['rescueRight0',356/1280,498],
     ['rescueLeft1',367/1280,411],['rescueRight1',409/1280,503],
     ['rescueLeft2',418/1280,406],['rescueRight2',469/1280,505],
     ['rescueLeft3',481/1280,398],['rescueRight3',548/1280,514],
     ['rescueLeft4',567/1280,390],['rescueRight4',644/1280,525],
     ['rescueFlag',215/1280],['rescueTree',555/1280,559],['rescueHydrant',1135/1280,538]
   ]],
   [95.95,-1349.9,340,6,90,[
     ['newHouseLeft',346/1280,236],['newHouseRight',663/1280,245],
     ['newHouseEntry',400/1280],['newHouseTrio',491/1280],
     ['beigeRoof',758/1280,328],['beigeDoor',900/1280]
   ]],
   [95.95,-1349.9,285,5,72,[
     ['newHouseLeft',779/1280]
   ]]
 ]){
   const view=new T.PerspectiveCamera(fov,16/9,.165,455);
   view.position.set(x,2.452,z);
   view.rotation.set(pitch*Math.PI/180,(340-heading)*Math.PI/180,0,'YXZ');
   view.updateMatrixWorld();
   for(const [key,u,row,anchor] of targets){
     assert.ok(landmarks[key],'Missing '+key);
     const p=new T.Vector3(...landmarks[key]);
     // In the close oblique views the camera and the building sit at
     // different elevations. Use the same footing as the corresponding
     // level() call. Other checks retain their local coordinates.
     if(anchor){
       const base=anchor==='local'?height(p.x,p.z):height(...anchor);
       p.y+=base-height(x,z)
     }
     p.project(view);
     const error=Math.abs((1+p.x)/2-u);
     assert.ok(Math.abs(p.z)<1&&Math.abs(p.y)<1&&error<.035,key+' deviates by '+(1280*error).toFixed(1)+' px');
     if(row!==undefined){
       const dy=Math.abs((1-p.y)*360-row);
       assert.ok(dy<25,key+' moved vertically by '+dy.toFixed(1)+' px')
     }
     worst=Math.max(worst,error);count++
   }
 }
 console.log('Central Nassau and Witherspoon, June 2026',count,'points, max horizontal error',
   (1280*worst).toFixed(1),'px')
}

// The market's level datum also applied to a shifted return and roof
// unit over Vandeventer. Check the actual pre-relief vertices here.
// The mapped L and its canopy fit inside the same small envelope.
// Pale edging from the library aisle used to cross the gray setts to the
// curb. Compare the top of each paving layer over the public sidewalk.
export function checkPlazaPaving(scene){
 const samples=[];
 for(const z of [-196.9,-197.1,-197.158,-197.22,-198.4,-200.3,-202.9,-203.3])
   for(let x=10.3;x<14.8;x+=.4)samples.push({x,z,setts:-Infinity,concrete:-Infinity});
 for(const {name,geometry} of scene.children){
   const layer={'Witherspoon setts':'setts',concrete:'concrete'}[name];
   if(!layer)continue;
   const p=geometry.attributes.position.array,ix=geometry.index.array;
   for(let i=0;i<ix.length;i+=3){
     const [a,b,c]=[3*ix[i],3*ix[i+1],3*ix[i+2]];
     if(Math.min(p[a],p[b],p[c])>14.8||Math.max(p[a],p[b],p[c])<10.3||
        Math.min(p[a+2],p[b+2],p[c+2])>-196.9||Math.max(p[a+2],p[b+2],p[c+2])<-203.3)continue;
     const ux=p[b]-p[a],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vz=p[c+2]-p[a+2],area=ux*vz-uz*vx;
     if(Math.abs(area)<1e-6)continue;
     for(const q of samples){
       const dx=q.x-p[a],dz=q.z-p[a+2],s=(dx*vz-dz*vx)/area,t=(ux*dz-uz*dx)/area;
       if(s<0||t<0||s+t>1)continue;
       const y=p[a+1]+s*(p[b+1]-p[a+1])+t*(p[c+1]-p[a+1]);
       // Ignore the canopy and roof slabs above the walk.
       if(y<p[a+1]+.5&&y<1)q[layer]=Math.max(q[layer],y)
     }
   }
 }
 for(const {x,z,setts,concrete} of samples){
   assert.ok(Number.isFinite(setts),'Missing sidewalk setts by the library at '+[x,z]);
   assert.ok(setts-concrete>.002,'Plaza paving crosses the library sidewalk at '+[x,z])
 }
}

export function checkMarketRoof(scene){
 const targets=[
   ['service roof','base',93.56,20.105,-104.34],
   ['support below unit','base',93.56,17.614,-104.34],
   ['Tulane wall','redbrick',111.41,17.506,-117.02],
   ['Tulane cap','base',111.41,17.607,-117.02],
   ['rear wing join','base',108.8,17.607,-109.67]
 ];
 const found=new Set();
 for(const {name,geometry} of scene.children){
   const p=geometry.attributes.position;
   for(const {start,end,anchor:[x,z]} of geometry.userData.levels||[]){
     if(Math.hypot(x-94.731,z+133.674)>.02)continue;
     for(let i=start;i<end;i++){
       const a=p.getX(i),b=p.getZ(i);
       assert.ok(a>63&&a<115&&b> -137&&b< -91,
         'Spring market geometry left the block at '+[a,b])
     }
     // These particular roofs are axis-aligned horizontal quads.
     for(let i=start;i+3<end;i+=4){
       const y=p.getY(i);
       if(y<17.4||p.getY(i+1)!==y||p.getY(i+2)!==y||p.getY(i+3)!==y||
          p.getX(i)!==p.getX(i+3)||p.getZ(i)!==p.getZ(i+1))continue;
       for(const [label,key,u,h,v] of targets){
         if(key===name&&Math.abs(y-h)<.04&&
            (u-p.getX(i))*(u-p.getX(i+2))<0&&(v-p.getZ(i))*(v-p.getZ(i+2))<0)
           found.add(label)
       }
     }
   }
 }
 for(const [label] of targets)assert.ok(found.has(label),'Missing Spring market '+label)
}

// These passages are narrow enough for a misplaced hedge or rear wall
// to seal the route. Sample the two connections to Spring, the plaza,
// the library entrance, the gates at the cemetery, and both the raised
// and level routes through the gap by 175. At 185, check the open
// and shut gates separately and follow the loop from three directions.
export function checkCentralPaths({allowed,heightAt,directory}){
 const routes={
   'West passage to Spring':[[32.51,-140],[32.51,-165.28]],
   'East passage to Spring':[[63.12,-140],[63.12,-165.28]],
   'Spring staircase approach':[[101.584,-146.411],[101.584,-151.954]],
   'Wiggins library corner to North Tulane':[
     [15.56,-262.92],[55.62,-265.61],[101.13,-270.39],[139.49,-274.41],[151.22,-276.08]
   ],
   'Wiggins north sidewalk past both gates':[
     [151.22,-288.21],[139.49,-286.55],[101.13,-282.53],[55.62,-277.75],[15.56,-275.06]
   ],
   'Sylvia Beach Way east outlet':[[102.41,-228.62],[101.55,-270.44],[101.13,-276.56]],
   'North Tulane fence and approach to 54':[[135.666,-227.2],[136.672,-160.3]],
   'North Tulane garage and utility pole':[[145.932,-160.3],[144.926,-227.2]],
   'South Tulane service apron':[[114.967,-100.138],[110.446,-100.138],[109.319,-100.138]],
   'Lincoln Court paired steps':[[136.713,-96.407],[136.681,-94.124]],
   'Lincoln Court single steps':[[131.829,-96.368],[131.79,-93.706]],
   'Across Hinds Plaza':[[15.332,-183],[39.127,-183]],
   'Hinds Plaza from the crossing':[[4.58,-186.78],[23.72,-188.17],[39.33,-188.41]],
   'Library café walk to Sylvia Beach Way':[[11.4,-199.5],[50,-199.5]],
   'Between the Hinds screens':[[10,-193.37],[23.42,-193.37],[23.42,-199.5]],
   'Library entrance':[[15.33,-189],[23.717,-188.17],[23.717,-199.555]],
   'Open gate to 185 Nassau':[[415.951,9.266],[415.951,11.927],[416.566,12.302]],
   'Witherspoon doors at the library':[[11.671,-226.723],[11.01,-207.56],[14.513,-207.561]],
   'Garden Theatre booth':[[217.395,-12.61],[217.395,-23.352]],
   'Garden Theatre east entrance':[[219.373,-12.61],[219.373,-23.998]],
   'Exit on Vandeventer':[[226.754,-58.082],[223.372,-58.082]],
   'East walk at the gallery':[[237.39,-66.34],[237.26,-80.11],[236.758,-114.27]],
   'West walk past the twin gables':[[226.644,-119.82],[225.81,-136.01]],
   'Record Exchange ramp':[[114.506,-84.296],[110.08,-84.296]],
   'Green sidewalk at Paul Robeson House':[[-14.161,-344.302],[-1.651,-343.268]],
   '114 Witherspoon apron':[[4.267,-367.016],[-.218,-367.016]],
   'Witherspoon west of the cemetery fence':[[8.451,-430.614],[8.016,-454.022],[8.047,-481.157]],
   'Upper pavement at Chapin':[[7.912,-463.496],[7.129,-464.606],[7.129,-478.674],[8.176,-480.67]],
   'Crossing Shirley Court by Hunan':[[19.467,-480.442],[19.667,-489.443],[20.127,-503.751],[20.669,-517.235]],
   'Torrey Lane corner':[[13.743,-498.046],[8.24,-498.22],[-15.8,-498.972]],
   'Approach to Mt. Pisgah':[[16.839,-553.681],[8.312,-553.661]],
   'Maclean sidewalk behind the corner pier':[[13.806,-560.648],[9.206,-559.957],[-14.027,-561.227]],
   'Paving among the trees at 190':[[15.269,-599.829],[6.539,-599.963]],
   'Brick walk at Hiltons':[[23.623,-669.534],[27.824,-669.598]],
   'Witherspoon Lane corner':[[25.634,-650.553],[30.46,-650.926],[45.28,-651.37]],
   'Walk to the deli':[[22.333,-855.75],[18.473,-856.345],[16.489,-856.415]],
   'North side of the steel sculpture':[
     [28.332,-813.121],[32.184,-813.078],[35.249,-816.054],
     [39.546,-816.475],[44.613,-813.179],[48.229,-813.464]
   ],
   'South side of the steel sculpture':[
     [29.61,-813.121],[32.184,-813.078],[35.249,-809.798],
     [39.546,-809.377],[44.613,-813.179],[48.229,-813.464]
   ],
   'Foot of the terrace stairs at Birch':[[31.762,-875.769],[34.491,-875.769]],
   'Homestead walk off Witherspoon':[
     [26.277,-982.156],[18.497,-982.342],[7.742,-982.438],[4.841,-981.174],[4.747,-976.713]
   ],
   'West walk through John Street':[
     [26.289,-990.472],[22.66,-993.38],[22.24,-997.43],[19.94,-1002.95],
     [20.99,-1035.78],[21.26,-1046.08],[24.29,-1131.33],[25.8,-1137.9],
     [25.427,-1148.461],[31.14,-1148.32],[32.281,-1148.284]
   ],
   'West walk through Community Park':[
     [25.427,-1148.461],[25.61,-1153.8],[25.89,-1158.04],[26.15,-1162.24],
     [28.24,-1227.94],[32.23,-1230.31],[32.31,-1236.37],[32.39,-1241.62],
     [30.59,-1243.79],[29.8,-1246.82],[30.92,-1255.17],[35.04,-1255.02],[37.22,-1254.945]
   ],
   'West walk by Witherspoon Hall':[
     [30.92,-1255.17],[35.95,-1292.71],[47.45,-1332.55],[51.27,-1335.69],[53.756,-1335.581]
   ],
   'To the foot of the municipal steps':[
     [43.97,-1275.436],[38.59,-1275.477],[33.66,-1275.596],[29.921,-1275.673]
   ],
   'West walk to crossing at John':[[21.265,-1046.08],[28.895,-1046.06]],
   'Greenview gate':[[164.45,-443.62],[161.14,-447.52],[157.89,-468.08]],
   '175 Nassau side entrance':[[349.112,9.266],[349.112,10.422],[349.441,19.057],[349.396,19.958],[348.143,19.958]],
   'Beside the ramp at 175':[[352.144,9.247],[352.144,20.538]],
   'Beside Thomas Sweet':[[378.81,9.72],[379.75,21.53]],
   'Open gate to the passage at 185':[
     [416.397,9.255],[416.417,12.33],[413.184,14.386],[411.731,19.387],
     [413.181,24.386],[416.602,26.521],[417.43,34.55],[420.007,34.37]
   ],
   'East half of the loop at 185':[
     [416.397,12.33],[419.937,14.386],[421.45,19.387],[419.986,24.386],[416.592,26.511]
   ],
   'Thomas Sweet to the loop':[
     [379.751,21.532],[386.103,24.51],[392.001,23.944],[394.756,18.6],
     [398.201,17.57],[402.709,20.806],[405.862,24.191],[411.739,19.409]
   ],
   'East exit at 185':[
     [421.451,19.391],[426.602,18.383],[430.72,21.541],[434.409,23.84],
     [438.92,21.576],[443.76,18.256],[450.379,17.757],[466.74,18.09],[466.24,9.294]
   ],
   'Approach the school steps from the garden':[[443.776,18.14],[443.797,23.54]],
   '195 Nassau and the mouth of the lane':[
     [477.315,8.712],[484.761,8.713],[484.771,9.678],[484.792,8.789],
     [489.817,8.795],[492.105,9.047],[494.667,8.728]
   ]
 };
 let samples=0;
 for(const [name,path] of Object.entries(routes)){
   for(let j=1;j<path.length;j++){
     const [x,z]=path[j-1],[u,v]=path[j];
     const n=Math.ceil(Math.hypot(u-x,v-z)/.061);
     for(let i=0;i<=n;i++){
       const a=x+(u-x)*i/n,b=z+(v-z)*i/n;
       assert.ok(allowed(a,b)&&Number.isFinite(heightAt(a,b)),name+' blocked or unsupported at '+[a,b]);
       samples++
     }
   }
 }
 for(const p of [[107.835,-284.858],[120.054,-286.144],[119,-269.579],[133.54,-244.24]])
   assert.ok(!allowed(...p),'Wiggins gates and work site should remain scenery at '+p);
 for(const p of [[42.5,-188.5],[42.5,-179.5],[11.419,-192.433],[11.707,-181.527],[14.26,-181]])
   assert.ok(!allowed(...p),'Missing Hinds tree or hedge at '+p);
 const upper=heightAt(7.129,-466.683),lower=heightAt(8.376,-466.683);
 assert.ok(upper>lower+.084&&upper<=.32,'Lost the raised walk at Chapin');
 for(const x of [439.741,440.665,441.23,442.088,442.728,443.511,443.833])
   assert.ok(!allowed(x,10.824),'The east gate and fence at 185 should be closed');
 assert.ok(!allowed(37.828,-812.926),'The walk should pass around the sculpture plinth');
 // The driveway crosses the curb with a shallow lip. Its two bays
 // share a level sidewalk and its separate paths stay off the route.
 for(const z of [-219.5,-217.14,-214.78]){
   const toe=heightAt(143.13,z),sill=heightAt(143.872,z);
   assert.ok(toe>.015&&sill>toe+.059&&sill<=.155,'Check the North Tulane curb at '+z)
 }
 const top=heightAt(110.08,-84.296),bottom=heightAt(112.622,-84.296);
 assert.ok(top>bottom+.095&&top<=.32,'Lost the sloped entrance at 20 South Tulane');
 const landing=heightAt(349.441,19.099),start=heightAt(349.112,10.513);
 assert.ok(landing>start+.129&&landing<=.32,'Lost the side ramp at 175 Nassau');
 for(const [name,address] of [
   ['Princeton Public Library','65 Witherspoon St'],
   ['Studio Copacabana','18 South Tulane St'],
   ['Princeton Record Exchange','20 South Tulane St'],
   ['Princeton Cemetery','29 Greenview Ave'],
   ['Firestone Library','1 Washington Rd'],
   ['Paul Robeson House','108–110 Witherspoon St'],
   ['Conexion Latina Multiservices','114 Witherspoon St'],
   ['Witherspoon Street Presbyterian Church','124 Witherspoon St'],
   ['Chapin Restaurant','146 Witherspoon St'],
   ['Moneybag','148 Witherspoon St'],
   ['La Mexicana Grocery','150 Witherspoon St'],
   ['Hunan Chinese Restaurant','157 Witherspoon St'],
   ['Studio ONE60','160 Witherspoon St'],
   ['Mt. Pisgah AME Church','172 Witherspoon St'],
   ['Douglass Hall','184 Witherspoon St'],
   ['Studio Hillier','190 Witherspoon St'],
   ['Hiltons Princeton','221 Witherspoon St'],
   ["Tiger's Deli",'266 Witherspoon St'],
   ['Avalon Princeton','100 Albert Way'],
   ['The Meeting House','277 Witherspoon St'],
   ['Elite Five Sushi & Grill','277 Witherspoon St'],
   ['Herring Properties','281 Witherspoon St, Suite 105'],
   ['Homestead Princeton','300 Witherspoon St'],
   ['Locomotion','287 Witherspoon St'],
   ['Fellowship in Prayer','291 Witherspoon St'],
   ['Community Park Elementary School','372 Witherspoon St'],
   ["Conte's Pizza and Bar",'339 Witherspoon St'],
   ['Tiger Garage','343 Witherspoon St'],
   ['Princeton Fire Department','363 Witherspoon St'],
   ['Witherspoon Hall','400 Witherspoon St'],
   ['Valley Road School','25 Valley Rd'],
   ['Princeton First Aid & Rescue Squad','2 Mount Lucas Rd'],
   ['New York Camera','173 Nassau St'],
   ['Hedy Shepard, Ltd.','175 Nassau St'],
   ['Nassau Sushi','179 Nassau St'],
   ['Thomas Sweet Ice Cream','183 Nassau St'],
   ['Lewis Center for the Arts','185 Nassau St'],
   ['Courtyard at 190 Nassau','190 Nassau St'],
   ['Zoq Designs','195 Nassau St, Suite 110'],
   ['Kumon of Princeton','195 Nassau St, Suite 2'],
   ['Corcoran Sawyer Smith','195 Nassau St, Suite 10']
 ]){
   const entries=directory.filter(d=>d.name===name);
   assert.equal(entries.length,1,'Check for duplicate finder entries for '+name);
   const [entry]=entries;
   assert.equal(entry?.address,address,'Check the finder entry for '+name)
 }
 console.log('Central Nassau, Hinds Plaza and Witherspoon paths',samples,'samples')
}
