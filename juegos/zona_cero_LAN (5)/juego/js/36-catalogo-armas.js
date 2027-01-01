/* Catálogo de armas. Índices 0–6 conservan el equipo y el equilibrio originales.
   Cada arma tiene silueta propia (culata, cargador, cañón, mira, acabado), no un simple cambio de color. */
(function(){
  const INF=1/0;
  const F={
    pistol:{d:1,r:.26,m:12,pel:1,sp:.032,v:720,rt:.95,life:.82,fl:.78,cs:3.4,kk:4,pool:0,snd:0,bk:0,res0:INF,rs:0,cc:'#c6a15a'},
    revolver:{d:1.75,r:.44,m:6,pel:1,sp:.02,v:780,rt:1.85,life:.95,fl:.95,cs:3.5,kk:8,pool:0,snd:0,bk:0,res0:INF,rs:0,cc:'#c6a15a'},
    smg:{d:.62,r:.056,m:32,pel:1,sp:.11,v:750,rt:1.35,life:.72,fl:.82,cs:3.1,kk:3.2,pool:5,snd:5,bk:5,res0:140,rs:0,cc:'#c6a15a'},
    rifle:{d:1.05,r:.09,m:30,pel:1,sp:.066,v:860,rt:1.5,life:1.12,fl:1.05,cs:3.6,kk:4.6,pool:2,snd:2,bk:2,res0:90,rs:2,cc:'#c6a15a'},
    battle:{d:1.9,r:.145,m:20,pel:1,sp:.048,v:910,rt:1.75,life:1.28,fl:1.28,cs:4.1,kk:8.2,pool:2,snd:2,bk:2,res0:70,rs:2,cc:'#c6a15a'},
    shotgun:{d:1,r:.84,m:6,pel:7,sp:.38,v:640,rt:1.7,life:.46,fl:1.55,cs:5.1,kk:13,pool:1,snd:1,bk:1,res0:24,rs:1,cc:'#8e2c24'},
    lmg:{d:.92,r:.078,m:100,pel:1,sp:.12,v:830,rt:3.45,life:1.12,fl:1.22,cs:3.8,kk:5.6,pool:4,snd:4,bk:4,res0:200,rs:2,cc:'#c6a15a'},
    dmr:{d:2.55,r:.27,m:10,pel:1,sp:.016,v:1120,rt:1.9,life:1.42,fl:1.28,cs:4.2,kk:8,pool:6,snd:2,bk:2,res0:40,rs:2,cc:'#c6a15a'},
    sniper:{d:5,r:1.08,m:5,pel:1,sp:.005,v:1480,rt:2.15,life:1.72,fl:1.48,cs:4.6,kk:10,pool:6,snd:2,bk:2,res0:25,rs:2,cc:'#c6a15a',sk:1},
    launcher:{d:42,r:1.15,m:1,pel:1,sp:.02,v:540,rt:2.3,life:1.5,fl:1.9,cs:3.6,kk:16,pool:3,snd:6,bk:6,res0:4,rs:3,cc:'#c6a15a',rk:1,spl:110}
  };
  const CLS={pistol:'Pistola',revolver:'Revólver',smg:'Subfusil',rifle:'Fusil de asalto',battle:'Fusil de combate',shotgun:'Escopeta',lmg:'Ametralladora',dmr:'Fusil de tirador',sniper:'Precisión',launcher:'Lanzador'};
  const DESC={
    pistol:'Arma corta. Ligera, de recarga rápida y fácil de controlar.',
    revolver:'Tambor de seis. Más daño por disparo y cadencia más pausada.',
    smg:'Cadencia alta a corta distancia. El cargador y la culata cambian el manejo.',
    rifle:'Equilibrio de alcance, cadencia y control. Base del combate sostenido.',
    battle:'Cartucho pesado. Menos cadencia, más daño y más retroceso.',
    shotgun:'Perdigones. Devastadora de cerca; el cañón y la acción cambian el ritmo.',
    lmg:'Fuego de apoyo. Cargador grande, recarga lenta y cañón pesado.',
    dmr:'Un disparo preciso a media y larga distancia, sin llegar al cerrojo puro.',
    sniper:'Máximo alcance. Pocos cartuchos y un disparo que decide el contacto.',
    launcher:'Daño en área. Poca munición y recarga larga.'
  };
  /* n, fam, ul, vis, stats opcionales. vis: stk mag hg opt muz fin wood bbl bwd extra len */
  const R=[
    ['Pistola','pistol',1,{stk:'none',mag:'box',hg:'short',opt:'iron',muz:'crown',fin:'blue',bbl:1,bwd:1,len:1},null],
    ['Escopeta','shotgun',1,{stk:'wood',mag:'tube',hg:'pump',opt:'bead',muz:'crown',fin:'blue',wood:'walnut',bbl:1.05,bwd:1.15,extra:'pump',len:1.08}, {d:1,r:.8,m:6,pel:7,sp:.4,v:640,rt:1.6,life:.45,fl:1.6,kk:14,res0:18,cc:'#c0392b',cs:5}],
    ['Fusil','rifle',1,{stk:'poly',mag:'curve',hg:'rib',opt:'dot',muz:'hider',fin:'park',bbl:1,bwd:1,len:1.05},{d:1,r:.085,m:30,pel:1,sp:.07,v:840,rt:1.5,life:1.1,fl:1.1,kk:4,res0:60}],
    ['Lanzacohetes','launcher',3,{stk:'none',mag:'none',hg:'grip',opt:'iron',muz:'bell',fin:'od',bbl:1.15,bwd:1.7,extra:'rocket',len:1.2},{d:45,r:1.1,m:1,pel:1,sp:.02,v:560,rt:2.2,life:1.5,fl:1.9,kk:18,res0:4,spl:110}],
    ['Ametralladora','lmg',6,{stk:'poly',mag:'boxammo',hg:'vent',opt:'iron',muz:'brake',fin:'park',bbl:1.08,bwd:1.2,extra:'bipod',len:1.12},{d:.9,r:.075,m:100,pel:1,sp:.11,v:820,rt:3.4,life:1.1,fl:1.2,kk:5,res0:200}],
    ['Subfusil','smg',1,{stk:'wire',mag:'straight',hg:'poly',opt:'iron',muz:'supp',fin:'park',bbl:.82,bwd:.95,len:.86},{d:.6,r:.055,m:35,pel:1,sp:.1,v:760,rt:1.3,life:.7,fl:.8,kk:3,res0:140}],
    ['Francotirador','sniper',9,{stk:'wood',mag:'internal',hg:'wood',opt:'long',muz:'brake',fin:'blue',wood:'walnut',bbl:1.28,bwd:.82,extra:'bipod',len:1.28},{d:5,r:1.05,m:5,pel:1,sp:.004,v:1500,rt:2.1,life:1.7,fl:1.5,kk:9,res0:25}],

    ['Pistola compacta','pistol',2,{stk:'none',mag:'box',hg:'short',opt:'iron',muz:'crown',fin:'park',bbl:.72,bwd:.92,len:.78,slide:'short'},{d:.85,r:.22,m:10,v:680,sp:.04}],
    ['Pistola de servicio','pistol',2,{stk:'none',mag:'box',hg:'short',opt:'iron',muz:'crown',fin:'blue',bbl:1.05,bwd:1.02,len:1.04,slide:'long'},{d:1.05,r:.27,m:15,v:740}],
    ['Pistola de cañón largo','pistol',4,{stk:'none',mag:'box',hg:'short',opt:'iron',muz:'crown',fin:'stainless',bbl:1.35,bwd:.9,len:1.18,slide:'target'},{d:1.15,r:.3,m:10,v:800,sp:.018}],
    ['Pistola de tiro','pistol',8,{stk:'none',mag:'box',hg:'short',opt:'dot',muz:'brake',fin:'stainless',bbl:1.22,bwd:1.05,len:1.12,slide:'comp'},{d:1.2,r:.28,m:12,v:790,sp:.016,kk:5}],
    ['Pistola de acero','pistol',5,{stk:'none',mag:'box',hg:'short',opt:'iron',muz:'crown',fin:'stainless',bbl:1,bwd:1.08,len:1,slide:'steel'},{d:1.1,r:.28,m:8,v:750}],
    ['Pistola con supresor','pistol',11,{stk:'none',mag:'box',hg:'short',opt:'iron',muz:'supp',fin:'park',bbl:1.05,bwd:.95,len:1.16}, {d:.95,r:.27,m:12,v:700,fl:.35}],
    ['Pistola de polímero','pistol',3,{stk:'none',mag:'box',hg:'short',opt:'iron',muz:'crown',fin:'poly',bbl:.95,bwd:1.05,len:.98,slide:'poly'},{d:.95,r:.24,m:17,v:710}],
    ['Pistola automática','pistol',14,{stk:'none',mag:'box',hg:'short',opt:'iron',muz:'comp',fin:'blue',bbl:1.08,bwd:1.1,len:1.08,extra:'auto'},{d:.7,r:.09,m:18,v:700,sp:.06,kk:3}],
    ['Pistola de bolsillo','pistol',2,{stk:'none',mag:'box',hg:'short',opt:'iron',muz:'crown',fin:'blue',bbl:.58,bwd:.85,len:.64,slide:'pocket'},{d:.75,r:.24,m:7,v:640,sp:.05}],
    ['Pistola de competición','pistol',16,{stk:'none',mag:'box',hg:'short',opt:'dot',muz:'comp',fin:'stainless',bbl:1.28,bwd:1,len:1.16,slide:'race'},{d:1.25,r:.26,m:14,v:810,sp:.014}],
    ['Pistola de corredera alta','pistol',7,{stk:'none',mag:'box',hg:'short',opt:'iron',muz:'crown',fin:'tan',bbl:1.02,bwd:1.12,len:1.02,slide:'high'},{d:1.08,r:.25,m:13,v:735}],
    ['Pistola de martillo visto','pistol',6,{stk:'none',mag:'box',hg:'short',opt:'iron',muz:'crown',fin:'blue',bbl:1.1,bwd:1,len:1.06,extra:'hammer'},{d:1.12,r:.3,m:9,v:760,sp:.022}],

    ['Revólver de servicio','revolver',4,{stk:'wood',mag:'cyl',hg:'none',opt:'iron',muz:'crown',fin:'blue',wood:'walnut',bbl:1,bwd:1,len:1},null],
    ['Revólver corto','revolver',3,{stk:'wood',mag:'cyl',hg:'none',opt:'iron',muz:'crown',fin:'park',wood:'beech',bbl:.62,bwd:1.05,len:.72},{d:1.45,r:.4,m:5,v:700,sp:.03}],
    ['Revólver de cañón largo','revolver',9,{stk:'wood',mag:'cyl',hg:'none',opt:'iron',muz:'crown',fin:'blue',wood:'dark',bbl:1.45,bwd:.92,len:1.28},{d:1.9,r:.48,m:6,v:840,sp:.014}],
    ['Revólver de acero','revolver',7,{stk:'wood',mag:'cyl',hg:'none',opt:'iron',muz:'crown',fin:'stainless',wood:'walnut',bbl:1.05,bwd:1.08,len:1.02},{d:1.8,r:.46,m:6,v:800}],
    ['Revólver de caza','revolver',13,{stk:'wood',mag:'cyl',hg:'none',opt:'scout',muz:'crown',fin:'blue',wood:'dark',bbl:1.25,bwd:1.12,len:1.18,extra:'scope'},{d:2.3,r:.55,m:6,v:860,sp:.012,kk:10}],
    ['Revólver de tambor ancho','revolver',10,{stk:'wood',mag:'cyl',hg:'none',opt:'iron',muz:'crown',fin:'park',wood:'beech',bbl:.9,bwd:1.25,len:.95,extra:'wide'},{d:2,r:.5,m:6,v:790,kk:9}],

    ['Subfusil compacto','smg',3,{stk:'fold',mag:'straight',hg:'poly',opt:'iron',muz:'hider',fin:'park',bbl:.7,bwd:.95,len:.74},{d:.58,r:.05,m:25,v:700}],
    ['Subfusil de culata plegable','smg',4,{stk:'fold',mag:'curve',hg:'rib',opt:'iron',muz:'crown',fin:'blue',bbl:.88,bwd:1,len:.9},{d:.64,r:.058,m:30}],
    ['Subfusil con supresor','smg',12,{stk:'wire',mag:'straight',hg:'poly',opt:'dot',muz:'supp',fin:'park',bbl:.9,bwd:.9,len:1.02},{d:.58,r:.06,m:30,fl:.32,v:700}],
    ['Subfusil de madera','smg',5,{stk:'wood',mag:'straight',hg:'wood',opt:'iron',muz:'crown',fin:'blue',wood:'walnut',bbl:.95,bwd:1,len:.96},{d:.68,r:.062,m:32,sp:.09}],
    ['Subfusil de cargador largo','smg',6,{stk:'poly',mag:'long',hg:'poly',opt:'iron',muz:'hider',fin:'park',bbl:.86,bwd:1,len:.92},{d:.6,r:.052,m:50,rt:1.55}],
    ['Subfusil de tambor','smg',15,{stk:'fold',mag:'drum',hg:'vent',opt:'iron',muz:'brake',fin:'park',bbl:.9,bwd:1.08,len:.98},{d:.58,r:.05,m:64,rt:2.1,sp:.13}],
    ['Subfusil de asalto corto','smg',8,{stk:'poly',mag:'curve',hg:'rail',opt:'holo',muz:'hider',fin:'tan',bbl:.8,bwd:1.05,len:.84},{d:.72,r:.06,m:30,v:780}],
    ['Subfusil de precisión corta','smg',11,{stk:'poly',mag:'straight',hg:'rail',opt:'scout',muz:'brake',fin:'park',bbl:1.05,bwd:.9,len:1},{d:.8,r:.08,m:20,sp:.04,v:820}],
    ['Subfusil de cañón pesado','smg',9,{stk:'poly',mag:'straight',hg:'vent',opt:'iron',muz:'brake',fin:'blue',bbl:1,bwd:1.25,len:.98},{d:.7,r:.064,m:32,kk:4.2}],
    ['Subfusil bullpup corto','smg',13,{stk:'bull',mag:'straight',hg:'poly',opt:'dot',muz:'hider',fin:'od',bbl:.95,bwd:1,len:.8},{d:.66,r:.054,m:30,v:760}],
    ['Subfusil de culata fija','smg',4,{stk:'poly',mag:'straight',hg:'rib',opt:'iron',muz:'crown',fin:'blue',bbl:.92,bwd:1,len:.94},{d:.63,r:.057,m:34}],
    ['Subfusil de cargador curvo','smg',7,{stk:'wire',mag:'curve',hg:'poly',opt:'iron',muz:'comp',fin:'park',bbl:.84,bwd:.98,len:.88},{d:.61,r:.053,m:36,v:745}],

    ['Carabina','rifle',3,{stk:'poly',mag:'curve',hg:'poly',opt:'iron',muz:'hider',fin:'park',bbl:.82,bwd:.95,len:.9},{d:.98,r:.088,m:30,v:820,life:1}],
    ['Carabina corta','rifle',5,{stk:'fold',mag:'curve',hg:'rail',opt:'dot',muz:'hider',fin:'tan',bbl:.7,bwd:1,len:.78},{d:.92,r:.084,m:30,v:780,sp:.08,life:.95}],
    ['Fusil de asalto','rifle',4,{stk:'poly',mag:'curve',hg:'rib',opt:'iron',muz:'hider',fin:'blue',bbl:1.05,bwd:1,len:1.08},{d:1.08,r:.092,m:30}],
    ['Fusil de asalto con mira','rifle',8,{stk:'poly',mag:'curve',hg:'rail',opt:'holo',muz:'hider',fin:'park',bbl:1,bwd:1,len:1.05},{d:1.05,r:.09,m:30,sp:.045}],
    ['Fusil de asalto de madera','rifle',6,{stk:'wood',mag:'curve',hg:'wood',opt:'iron',muz:'brake',fin:'blue',wood:'walnut',bbl:1.08,bwd:1.02,len:1.1},{d:1.12,r:.095,m:30,kk:5.2}],
    ['Fusil bullpup','rifle',10,{stk:'bull',mag:'curve',hg:'poly',opt:'holo',muz:'hider',fin:'od',bbl:1.12,bwd:1,len:.92},{d:1.06,r:.088,m:30,v:870}],
    ['Fusil de asalto pesado','rifle',12,{stk:'poly',mag:'straight',hg:'vent',opt:'dot',muz:'brake',fin:'park',bbl:1.1,bwd:1.18,len:1.12},{d:1.25,r:.1,m:25,kk:6}],
    ['Carabina de paracaidista','rifle',7,{stk:'fold',mag:'curve',hg:'poly',opt:'iron',muz:'crown',fin:'park',bbl:.74,bwd:.92,len:.8},{d:.9,r:.08,m:30,v:790,sp:.085}],
    ['Fusil con lanzagranadas','rifle',18,{stk:'poly',mag:'curve',hg:'ubgl',opt:'iron',muz:'hider',fin:'park',bbl:1,bwd:1.05,extra:'ubgl',len:1.08},{d:1.02,r:.095,m:30}],
    ['Fusil de asalto con supresor','rifle',16,{stk:'poly',mag:'curve',hg:'rail',opt:'dot',muz:'supp',fin:'park',bbl:1.02,bwd:.92,len:1.18},{d:1,r:.092,m:30,fl:.4,v:800}],
    ['Fusil de asalto de cañón largo','rifle',11,{stk:'poly',mag:'curve',hg:'rib',opt:'iron',muz:'hider',fin:'blue',bbl:1.28,bwd:.92,len:1.22},{d:1.15,r:.095,m:30,v:920,life:1.25,sp:.05}],
    ['Carabina de tirador','rifle',14,{stk:'poly',mag:'straight',hg:'rail',opt:'scout',muz:'brake',fin:'tan',bbl:1.15,bwd:.9,len:1.12},{d:1.45,r:.14,m:20,sp:.03,v:980}],
    ['Fusil de asalto compacto','rifle',5,{stk:'poly',mag:'curve',hg:'short',opt:'iron',muz:'comp',fin:'poly',bbl:.68,bwd:1.02,len:.76},{d:.95,r:.082,m:30,v:770,sp:.09}],
    ['Fusil de asalto con bípode','rifle',13,{stk:'poly',mag:'curve',hg:'vent',opt:'iron',muz:'hider',fin:'od',bbl:1.12,bwd:1.05,extra:'bipod',len:1.1},{d:1.08,r:.09,m:30,sp:.04}],
    ['Fusil de asalto claro','rifle',9,{stk:'poly',mag:'curve',hg:'rail',opt:'dot',muz:'hider',fin:'tan',bbl:1,bwd:1,len:1.04},{d:1.04,r:.088,m:30}],
    ['Carabina de madera','rifle',6,{stk:'wood',mag:'curve',hg:'wood',opt:'iron',muz:'crown',fin:'blue',wood:'beech',bbl:.86,bwd:1,len:.92},{d:1,r:.09,m:25,v:830}],
    ['Fusil de asalto de madera clara','rifle',8,{stk:'wood',mag:'straight',hg:'wood',opt:'iron',muz:'hider',fin:'park',wood:'beech',bbl:1.02,bwd:1,len:1.06},{d:1.06,r:.093,m:30}],

    ['Fusil de combate','battle',10,{stk:'poly',mag:'straight',hg:'poly',opt:'iron',muz:'brake',fin:'park',bbl:1.08,bwd:1.08,len:1.12},null],
    ['Fusil de combate de madera','battle',9,{stk:'wood',mag:'straight',hg:'wood',opt:'iron',muz:'crown',fin:'blue',wood:'walnut',bbl:1.12,bwd:1.05,len:1.16},{d:1.95,r:.15,m:20}],
    ['Fusil de combate con mira','battle',14,{stk:'poly',mag:'straight',hg:'rail',opt:'scout',muz:'brake',fin:'park',bbl:1.1,bwd:1.05,len:1.14},{d:2,r:.16,m:20,sp:.03}],
    ['Fusil de combate corto','battle',12,{stk:'fold',mag:'straight',hg:'poly',opt:'iron',muz:'hider',fin:'blue',bbl:.86,bwd:1.1,len:.94},{d:1.75,r:.14,m:20,v:840,sp:.06}],
    ['Fusil de combate pesado','battle',17,{stk:'poly',mag:'straight',hg:'vent',opt:'iron',muz:'brake',fin:'park',bbl:1.15,bwd:1.22,len:1.18},{d:2.15,r:.17,m:15,kk:10}],
    ['Fusil semiautomático','battle',8,{stk:'wood',mag:'internal',hg:'wood',opt:'iron',muz:'crown',fin:'blue',wood:'walnut',bbl:1.18,bwd:.95,len:1.2},{d:1.7,r:.16,m:8,sp:.028,v:940}],
    ['Fusil de combate con bípode','battle',16,{stk:'poly',mag:'straight',hg:'vent',opt:'dot',muz:'brake',fin:'od',bbl:1.12,bwd:1.1,extra:'bipod',len:1.16},{d:1.95,r:.15,m:20,sp:.035}],
    ['Fusil de combate de cañón largo','battle',15,{stk:'wood',mag:'straight',hg:'wood',opt:'iron',muz:'brake',fin:'blue',wood:'dark',bbl:1.32,bwd:1,len:1.28},{d:2.05,r:.155,m:20,v:980,life:1.4}],
    ['Fusil de combate con supresor','battle',19,{stk:'poly',mag:'straight',hg:'rail',opt:'scout',muz:'supp',fin:'park',bbl:1.05,bwd:1,len:1.24},{d:1.85,r:.16,m:20,fl:.42}],

    ['Escopeta de corredera','shotgun',3,{stk:'wood',mag:'tube',hg:'pump',opt:'bead',muz:'crown',fin:'blue',wood:'walnut',bbl:1,bwd:1.12,extra:'pump',len:1.05},null],
    ['Escopeta semiautomática','shotgun',8,{stk:'poly',mag:'tube',hg:'poly',opt:'bead',muz:'crown',fin:'park',bbl:1.02,bwd:1.15,len:1.06},{d:1,r:.55,m:7,pel:7,rt:1.8}],
    ['Escopeta de dos cañones','shotgun',6,{stk:'wood',mag:'none',hg:'wood',opt:'bead',muz:'crown',fin:'blue',wood:'walnut',bbl:1.05,bwd:1.45,extra:'double',len:1.02},{d:1.15,r:1.05,m:2,pel:8,rt:2.2,sp:.42}],
    ['Escopeta recortada','shotgun',4,{stk:'none',mag:'tube',hg:'pump',opt:'bead',muz:'crown',fin:'park',bbl:.55,bwd:1.2,extra:'pump',len:.62},{d:.9,r:.72,m:4,pel:8,sp:.55,life:.32,v:560}],
    ['Escopeta de combate','shotgun',10,{stk:'poly',mag:'tube',hg:'rail',opt:'dot',muz:'brake',fin:'park',bbl:.95,bwd:1.18,extra:'pump',len:1},{d:1.05,r:.7,m:8,pel:7}],
    ['Escopeta bullpup','shotgun',14,{stk:'bull',mag:'tube',hg:'poly',opt:'holo',muz:'crown',fin:'od',bbl:1.05,bwd:1.15,extra:'pump',len:.86},{d:1,r:.78,m:6,pel:7}],
    ['Escopeta de caza','shotgun',5,{stk:'wood',mag:'none',hg:'wood',opt:'bead',muz:'crown',fin:'blue',wood:'beech',bbl:1.25,bwd:1.05,extra:'break',len:1.22},{d:1.1,r:1.15,m:2,pel:8,rt:2.4,sp:.32,life:.55}],
    ['Escopeta con cargador','shotgun',12,{stk:'poly',mag:'box',hg:'poly',opt:'iron',muz:'crown',fin:'park',bbl:.98,bwd:1.12,len:1.02},{d:.95,r:.62,m:8,pel:6,rt:1.5}],
    ['Escopeta de cañón largo','shotgun',9,{stk:'wood',mag:'tube',hg:'pump',opt:'bead',muz:'choke',fin:'blue',wood:'dark',bbl:1.35,bwd:1.05,extra:'pump',len:1.28},{d:1.05,r:.9,m:5,pel:7,sp:.28,life:.58,v:680}],
    ['Escopeta de corredera corta','shotgun',7,{stk:'wood',mag:'tube',hg:'pump',opt:'bead',muz:'crown',fin:'park',wood:'beech',bbl:.78,bwd:1.15,extra:'pump',len:.84},{d:.95,r:.76,m:5,pel:7,sp:.46,life:.38}],

    ['Ametralladora ligera','lmg',8,{stk:'poly',mag:'boxammo',hg:'vent',opt:'iron',muz:'brake',fin:'park',bbl:1,bwd:1.15,extra:'bipod',len:1.08},null],
    ['Ametralladora de tambor','lmg',11,{stk:'wood',mag:'drum',hg:'wood',opt:'iron',muz:'hider',fin:'blue',wood:'walnut',bbl:1.05,bwd:1.1,extra:'bipod',len:1.1},{d:.88,r:.07,m:75,rt:2.8}],
    ['Ametralladora de cinta','lmg',13,{stk:'poly',mag:'belt',hg:'vent',opt:'iron',muz:'brake',fin:'park',bbl:1.12,bwd:1.22,extra:'bipod',len:1.16},{d:.95,r:.072,m:120,rt:4}],
    ['Ametralladora de escuadra','lmg',15,{stk:'poly',mag:'belt',hg:'heat',opt:'dot',muz:'brake',fin:'od',bbl:1.08,bwd:1.18,extra:'bipod',len:1.14},{d:1,r:.08,m:100}],
    ['Ametralladora pesada de apoyo','lmg',20,{stk:'poly',mag:'belt',hg:'heat',opt:'iron',muz:'brake',fin:'park',bbl:1.2,bwd:1.35,extra:'bipod',len:1.24},{d:1.15,r:.09,m:150,rt:4.4,kk:7,sp:.14}],
    ['Ametralladora con mira','lmg',16,{stk:'poly',mag:'boxammo',hg:'vent',opt:'scout',muz:'brake',fin:'tan',bbl:1.05,bwd:1.12,extra:'bipod',len:1.1},{d:.9,r:.076,m:80,sp:.08}],
    ['Ametralladora de cañón cambiable','lmg',14,{stk:'poly',mag:'belt',hg:'vent',opt:'iron',muz:'hider',fin:'blue',bbl:1.15,bwd:1.28,extra:'bipod',len:1.18},{d:.96,r:.074,m:100,rt:3.2}],
    ['Ametralladora de apoyo ligero','lmg',10,{stk:'poly',mag:'drum',hg:'poly',opt:'iron',muz:'hider',fin:'park',bbl:.95,bwd:1.08,len:1.02},{d:.84,r:.068,m:60,rt:2.6,kk:4.5}],

    ['Fusil de tirador','dmr',12,{stk:'poly',mag:'straight',hg:'rail',opt:'long',muz:'brake',fin:'park',bbl:1.18,bwd:.88,len:1.2},null],
    ['Fusil de tirador de madera','dmr',11,{stk:'wood',mag:'straight',hg:'wood',opt:'long',muz:'crown',fin:'blue',wood:'walnut',bbl:1.2,bwd:.9,len:1.22},{d:2.5,r:.28,m:10}],
    ['Fusil de tirador semiautomático','dmr',13,{stk:'poly',mag:'straight',hg:'poly',opt:'scout',muz:'brake',fin:'tan',bbl:1.15,bwd:.9,len:1.16},{d:2.35,r:.22,m:15,sp:.02}],
    ['Fusil de tirador con bípode','dmr',15,{stk:'poly',mag:'straight',hg:'rail',opt:'long',muz:'brake',fin:'od',bbl:1.22,bwd:.9,extra:'bipod',len:1.24},{d:2.6,r:.3,m:10,sp:.012}],
    ['Fusil de tirador corto','dmr',10,{stk:'poly',mag:'straight',hg:'rail',opt:'scout',muz:'hider',fin:'park',bbl:.95,bwd:.92,len:1.02},{d:2.2,r:.24,m:10,v:1000}],
    ['Fusil de tirador de cerrojo corto','dmr',14,{stk:'wood',mag:'internal',hg:'wood',opt:'scout',muz:'crown',fin:'blue',wood:'beech',bbl:1,bwd:.85,extra:'bolt',len:1.05},{d:2.8,r:.55,m:5,rt:1.6}],
    ['Fusil de tirador con supresor','dmr',18,{stk:'poly',mag:'straight',hg:'rail',opt:'long',muz:'supp',fin:'park',bbl:1.1,bwd:.86,len:1.28},{d:2.4,r:.28,m:10,fl:.38}],
    ['Fusil de tirador pesado','dmr',17,{stk:'poly',mag:'straight',hg:'vent',opt:'long',muz:'brake',fin:'blue',bbl:1.25,bwd:1.05,len:1.26},{d:2.9,r:.32,m:8,kk:9}],

    ['Rifle de cerrojo','sniper',12,{stk:'poly',mag:'internal',hg:'poly',opt:'long',muz:'brake',fin:'park',bbl:1.3,bwd:.8,extra:'bolt',len:1.3},null],
    ['Rifle de cerrojo de madera','sniper',10,{stk:'wood',mag:'internal',hg:'wood',opt:'long',muz:'crown',fin:'blue',wood:'walnut',bbl:1.26,bwd:.82,extra:'bolt',len:1.28},{d:4.8,r:1.05,m:5}],
    ['Rifle de precisión largo','sniper',16,{stk:'poly',mag:'box',hg:'rail',opt:'long',muz:'brake',fin:'park',bbl:1.42,bwd:.78,extra:'bipod',len:1.4},{d:5.3,r:1.15,m:5,v:1600,life:1.85}],
    ['Rifle de precisión con bípode','sniper',14,{stk:'poly',mag:'internal',hg:'poly',opt:'long',muz:'brake',fin:'od',bbl:1.32,bwd:.84,extra:'bipod',len:1.32},{d:5.1,r:1.1,m:5,sp:.004}],
    ['Rifle antimaterial','sniper',22,{stk:'poly',mag:'box',hg:'vent',opt:'long',muz:'brake',fin:'park',bbl:1.38,bwd:1.15,extra:'bipod',len:1.38,heavy:1},{d:6.4,r:1.35,m:5,v:1550,kk:14,life:1.8}],
    ['Rifle de cerrojo corto','sniper',11,{stk:'wood',mag:'internal',hg:'wood',opt:'scout',muz:'crown',fin:'blue',wood:'beech',bbl:1.05,bwd:.84,extra:'bolt',len:1.08},{d:4.4,r:.95,m:4,v:1300}],
    ['Rifle de precisión con supresor','sniper',20,{stk:'poly',mag:'internal',hg:'poly',opt:'long',muz:'supp',fin:'park',bbl:1.22,bwd:.8,extra:'bolt',len:1.36},{d:4.7,r:1.12,m:5,fl:.4}],
    ['Rifle de largo alcance','sniper',18,{stk:'wood',mag:'box',hg:'wood',opt:'long',muz:'brake',fin:'blue',wood:'dark',bbl:1.45,bwd:.8,extra:'bipod',len:1.42},{d:5.5,r:1.2,m:5,v:1650,sp:.0035}],
    ['Rifle de cerrojo de caza','sniper',9,{stk:'wood',mag:'internal',hg:'wood',opt:'scout',muz:'crown',fin:'blue',wood:'walnut',bbl:1.15,bwd:.86,extra:'bolt',len:1.16},{d:4.2,r:1,m:4,v:1280,res0:20}],

    ['Lanzagranadas','launcher',12,{stk:'wood',mag:'none',hg:'wood',opt:'iron',muz:'crown',fin:'blue',wood:'walnut',bbl:.85,bwd:1.35,extra:'nade',len:.9},{d:32,r:1.05,m:1,v:420,rt:2,spl:78,kk:12,res0:6,life:1.1}],
    ['Lanzagranadas de tambor','launcher',17,{stk:'poly',mag:'drum',hg:'poly',opt:'iron',muz:'crown',fin:'park',bbl:.8,bwd:1.4,extra:'nadedrum',len:.95},{d:28,r:.7,m:6,v:400,rt:3.2,spl:70,kk:10,res0:12,life:1}],
    ['Lanzacohetes ligero','launcher',8,{stk:'none',mag:'none',hg:'grip',opt:'iron',muz:'bell',fin:'od',bbl:.95,bwd:1.45,extra:'rocket',len:1.02},{d:36,r:1,m:1,v:580,rt:2,spl:92,kk:14,res0:5}],
    ['Lanzacohetes pesado','launcher',15,{stk:'none',mag:'none',hg:'grip',opt:'scout',muz:'bell',fin:'od',bbl:1.25,bwd:1.9,extra:'rocket',len:1.32},{d:52,r:1.35,m:1,v:500,rt:2.6,spl:130,kk:20,res0:3}],
    ['Cañón sin retroceso','launcher',19,{stk:'none',mag:'none',hg:'grip',opt:'iron',muz:'bell',fin:'park',bbl:1.2,bwd:1.55,extra:'recoilless',len:1.28},{d:48,r:1.25,m:1,v:640,rt:2.5,spl:120,kk:17,res0:3}],
    ['Lanzagranadas de un tiro','launcher',10,{stk:'poly',mag:'none',hg:'poly',opt:'iron',muz:'crown',fin:'tan',bbl:.7,bwd:1.3,extra:'nade',len:.78},{d:30,r:1,m:1,v:400,rt:1.8,spl:74,kk:11,res0:6,life:1}]
  ];

  function build(row,i){
    const fam=row[1], base=F[fam], vis=Object.assign({fam:fam}, row[3]||{});
    const w=Object.assign({n:row[0],fam:fam,cls:CLS[fam],desc:DESC[fam],ul:row[2],vis:vis}, base, row[4]||{});
    if(w.sk)w.sk=[2,{sn:1}];
    if(fam==='launcher'){w.rk=1;w.bk=6;w.snd=6}
    w.id=i;
    return w;
  }
  const WP=R.map(build);
  if(WP.length<100)console.warn('Catálogo de armas:',WP.length);
  window.ZC_WP=WP;
  window.ZC_WCLASS=CLS;
  window.ammoAdd=function(pool,n){
    if(!window.p&&typeof p==='undefined')return;
    const P=typeof p!=='undefined'?p:null; if(!P||!P.res)return;
    for(let i=0;i<WP.length;i++) if(WP[i].pool===pool && P.res[i]!==INF) P.res[i]+=n;
  };
  window.weaponSound=function(w){return w&&w.rk?6:(w&&w.snd!=null?w.snd:2)};
  window.weaponBullet=function(w){return w&&w.rk?6:(w&&w.bk!=null?w.bk:2)};
  window.weaponSplash=function(w){return w&&w.rk?(w.spl||110):0};
})();
