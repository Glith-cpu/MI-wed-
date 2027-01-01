/* Armas de Último Puesto añadidas al arsenal. No quita ninguna de las 104.
   Si el nombre ya existe, se añade « · Último Puesto» para no duplicar el nombre. */
(function(){
  const WP=window.ZC_WP;
  if(!WP)return;
  const INF=1/0;
  const usados=new Set(WP.map(w=>w.n));
  function nombre(n){
    if(!usados.has(n)){usados.add(n);return n}
    let alt=n+' · Último Puesto', k=2;
    while(usados.has(alt)) alt=n+' · Último Puesto '+k++;
    usados.add(alt);
    return alt;
  }
  const FAM={
    pistol:{fam:'pistol',cls:'Pistola',pool:0,snd:0,bk:0,res0:INF,rs:0,cc:'#c6a15a',vis:{stk:'none',mag:'box',hg:'short',opt:'iron',muz:'crown',fin:'blue',bbl:1,bwd:1,len:1}},
    revolver:{fam:'revolver',cls:'Revólver',pool:0,snd:0,bk:0,res0:INF,rs:0,cc:'#c6a15a',vis:{stk:'none',mag:'box',hg:'short',opt:'iron',muz:'crown',fin:'blue',bbl:1,bwd:1,len:1}},
    smg:{fam:'smg',cls:'Subfusil',pool:5,snd:5,bk:5,res0:140,rs:0,cc:'#c6a15a',vis:{stk:'wire',mag:'straight',hg:'poly',opt:'iron',muz:'supp',fin:'park',bbl:.82,bwd:.95,len:.86}},
    rifle:{fam:'rifle',cls:'Fusil de asalto',pool:2,snd:2,bk:2,res0:90,rs:2,cc:'#c6a15a',vis:{stk:'poly',mag:'curve',hg:'rib',opt:'dot',muz:'hider',fin:'park',bbl:1,bwd:1,len:1.05}},
    shotgun:{fam:'shotgun',cls:'Escopeta',pool:1,snd:1,bk:1,res0:24,rs:1,cc:'#8e2c24',vis:{stk:'wood',mag:'tube',hg:'pump',opt:'bead',muz:'crown',fin:'blue',wood:'walnut',bbl:1.05,bwd:1.15,extra:'pump',len:1.08}},
    lmg:{fam:'lmg',cls:'Ametralladora',pool:4,snd:4,bk:4,res0:200,rs:2,cc:'#c6a15a',vis:{stk:'poly',mag:'boxammo',hg:'vent',opt:'iron',muz:'brake',fin:'park',bbl:1.08,bwd:1.2,extra:'bipod',len:1.12}},
    sniper:{fam:'sniper',cls:'Precisión',pool:6,snd:2,bk:2,res0:25,rs:2,cc:'#c6a15a',sk:1,vis:{stk:'wood',mag:'internal',hg:'wood',opt:'long',muz:'brake',fin:'blue',wood:'walnut',bbl:1.28,bwd:.82,extra:'bipod',len:1.28}},
    launcher:{fam:'launcher',cls:'Lanzador',pool:3,snd:6,bk:6,res0:4,rs:3,cc:'#c6a15a',rk:1,spl:110,vis:{stk:'none',mag:'none',hg:'grip',opt:'iron',muz:'bell',fin:'od',bbl:1.15,bwd:1.7,extra:'rocket',len:1.2}},
    melee:{fam:'pistol',cls:'Arma blanca',pool:0,snd:0,bk:0,res0:INF,rs:0,cc:'#c6a15a',vis:{stk:'none',mag:'none',hg:'short',opt:'iron',muz:'crown',fin:'stainless',bbl:.4,bwd:.7,len:.45}}
  };
  /* n, familia, dibujo, stats de Zona Cero derivados de las del otro juego */
  const NUEVAS=[
    ['Pistola de oficial','pistol',{up:'luger'},{d:1.05,r:.24,m:12,v:740,rt:.9,kk:4}],
    ['Revólver reglamentario','revolver',{up:'revolver'},{d:1.85,r:.42,m:6,v:780,rt:1.8,kk:8}],
    ['Fusil de cerrojo','sniper',{up:'cerrojo'},{d:4.6,r:1.02,m:5,v:1400,rt:2.05,kk:9,life:1.65}],
    ['Escopeta de trinchera','shotgun',{up:'trinchera'},{d:1.1,r:.78,m:6,pel:7,sp:.36,v:640,rt:1.65,kk:13}],
    ['Subfusil de tambor','smg',{up:'tambor'},{d:.68,r:.06,m:32,v:760,rt:1.3,kk:3.2}],
    ['Fusil semiautomático','rifle',{up:'semi'},{d:1.15,r:.1,m:20,v:880,rt:1.55,kk:5}],
    ['Ametralladora de apoyo','lmg',{up:'apoyo'},{d:1.05,r:.08,m:80,v:820,rt:3.3,kk:6}],
    ['Fusil de selva','rifle',{up:'selva'},{d:1.12,r:.095,m:25,v:850,rt:1.45,kk:4.4}],
    ['Machete','melee',{up:'machete'},{d:2.4,r:.38,m:1,v:420,life:.12,rt:.2,kk:2,fl:.2,sp:.02}],
    ['Carabina táctica','rifle',{up:'carabina'},{d:1.18,r:.088,m:30,v:900,rt:1.4,kk:4.5}],
    ['Pistola de servicio','pistol',{up:'pistola'},{d:1.08,r:.23,m:15,v:750,rt:.92,kk:4}],
    ['Fusil antimaterial','sniper',{up:'franco'},{d:6.2,r:1.25,m:5,v:1550,rt:2.2,kk:12,life:1.8}],
    ['Lanzacohetes','launcher',{up:'lanza'},{d:48,r:1.2,m:1,v:520,rt:2.4,kk:16,spl:100,res0:4}],
    ['Subfusil compacto','smg',{up:'compacto'},{d:.64,r:.052,m:28,v:770,rt:1.2,kk:3}],
    ['Escopeta de dos cañones','shotgun',{up:'doble'},{d:1.25,r:.9,m:2,pel:8,sp:.34,v:620,rt:1.9,kk:15}],
    ['Ametralladora ligera','lmg',{up:'ligera'},{d:.98,r:.07,m:100,v:840,rt:3.1,kk:5.4}],
    ['Pistola','pistol',{svg:'pistola'},{d:1,r:.3,m:12,v:900,sp:.03,rt:1.2,kk:4}],
    ['Subfusil','smg',{svg:'subfusil'},{d:.7,r:.07,m:30,v:950,sp:.12,rt:1.2,kk:3.4}],
    ['Rifle de asalto','rifle',{svg:'rifle_asalto'},{d:1.05,r:.11,m:30,v:1200,sp:.05,rt:1.2,kk:4.6}],
    ['Escopeta','shotgun',{svg:'escopeta'},{d:1,r:.8,m:6,pel:8,sp:.3,v:900,rt:1.2,kk:13}],
    ['Francotirador','sniper',{svg:'francotirador'},{d:5.2,r:1.2,m:5,v:2200,sp:.004,rt:1.2,kk:11,life:1.8}],
    ['Ametralladora','lmg',{svg:'ametralladora'},{d:.95,r:.06,m:100,v:1100,sp:.09,rt:1.2,kk:5.2}],
    ['Lanzacohetes','launcher',{svg:'lanzacohetes'},{d:50,r:1.3,m:1,v:500,rt:1.2,kk:16,spl:90,res0:4}],
    ['Cuchillo','melee',{svg:'cuchillo'},{d:2.2,r:.35,m:1,v:400,life:.12,rt:.2,kk:1,fl:.15,sp:.02}]
  ];
  for(const [n,fam,draw,st] of NUEVAS){
    const base=FAM[fam];
    const w=Object.assign({
      n:nombre(n), fam:base.fam, cls:base.cls, desc:'Arma de Último Puesto. '+base.cls+'.',
      ul:1, vis:Object.assign({fam:base.fam}, base.vis),
      d:1, r:.2, m:12, pel:1, sp:.04, v:800, rt:1.4, life:.9, fl:1, cs:3.5, kk:4,
      pool:base.pool, snd:base.snd, bk:base.bk, res0:base.res0, rs:base.rs, cc:base.cc
    }, st, draw);
    if(base.sk)w.sk=[2,{sn:1}];
    if(base.rk){w.rk=1;w.spl=st.spl||base.spl}
    w.id=WP.length;
    WP.push(w);
  }
  window.ZC_PUESTO_ARMAS=NUEVAS.length;
})();
