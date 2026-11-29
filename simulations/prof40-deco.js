/* PROF 4.0 — décor animé des marges (écrans larges uniquement).
   Purement décoratif : invisible pour les lecteurs d'écran, sans clic, couleur = néon de la matière. */
(function(){
  if(window.__p4deco)return;window.__p4deco=1;
  var hex=function(cx,cy,r){var p=[];for(var i=0;i<6;i++){var a=Math.PI/180*(60*i-90);p.push((cx+r*Math.cos(a)).toFixed(1)+","+(cy+r*Math.sin(a)).toFixed(1))}return p.join(" ")};
  function side(flip){
    var s=flip?-1:1, X=function(x){return flip?300-x:x};
    // pistes de circuit : départ du bord, coudes à angle droit
    var traces=[
      [[X(20),0],[X(20),180],[X(70),230],[X(70),520],[X(30),560],[X(30),1000]],
      [[X(110),0],[X(110),90],[X(160),140],[X(160),330],[X(120),370],[X(120),700],[X(170),750],[X(170),1000]],
      [[X(240),0],[X(240),260],[X(200),300],[X(200),460],[X(250),510],[X(250),860],[X(210),900],[X(210),1000]]
    ];
    var d=function(t){return "M"+t.map(function(p){return p[0]+" "+p[1]}).join(" L")};
    var g='';
    traces.forEach(function(t,i){
      g+='<path d="'+d(t)+'" class="tr"/>';
      g+='<path d="'+d(t)+'" class="pulse" style="animation-delay:'+(-i*2.7)+'s;animation-duration:'+(7+i*1.6)+'s"/>';
      t.slice(1,-1).forEach(function(p,k){if(k%2===0)g+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3" class="node" style="animation-delay:'+(k*0.9+i)+'s"/>'});
    });
    // grand anneau hexagonal tournant
    var cx=X(150),cy=640;
    var ring='<g class="spin" style="transform-origin:'+cx+'px '+cy+'px"><polygon points="'+hex(cx,cy,92)+'" class="ring"/>';
    for(var i=0;i<24;i++){var a=i*15*Math.PI/180;ring+='<line x1="'+(cx+100*Math.cos(a)).toFixed(1)+'" y1="'+(cy+100*Math.sin(a)).toFixed(1)+'" x2="'+(cx+(i%2?106:112)*Math.cos(a)).toFixed(1)+'" y2="'+(cy+(i%2?106:112)*Math.sin(a)).toFixed(1)+'" class="tick"/>'}
    ring+='</g><g class="spin rev" style="transform-origin:'+cx+'px '+cy+'px"><polygon points="'+hex(cx,cy,64)+'" class="ring dash"/></g>';
    ring+='<polygon points="'+hex(cx,cy,30)+'" class="core"/><polygon points="'+hex(cx,cy,12)+'" class="dot"/>';
    // petites barres de mesure
    var bars='';for(var j=0;j<7;j++){bars+='<rect x="'+(X(105)+(flip?-1:1)*j*14-(flip?8:0))+'" y="930" width="8" height="40" class="bar" style="animation-delay:'+(-j*0.37)+'s"/>'}
    var svg='<svg viewBox="0 0 300 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+g+ring+bars+'</svg>';
    // hexagones qui flottent vers le haut
    var parts='';for(var k=0;k<9;k++){var sz=10+((k*7)%18);parts+='<i style="left:'+((k*37)%90+4)+'%;width:'+sz+'px;height:'+sz+'px;animation-duration:'+(11+(k*5)%9)+'s;animation-delay:'+(-k*2.3)+'s"></i>'}
    var lab=flip?'<span class="lab">RÉVISER · RÉUSSIR</span><span class="code">SYS // STMG-T</span>':'<span class="lab">APPRENDRE · COMPRENDRE</span><span class="code">PROF 4.0 // 01</span>';
    var el=document.createElement('div');el.className='p4side '+(flip?'r':'l');el.setAttribute('aria-hidden','true');
    el.innerHTML=svg+'<div class="parts">'+parts+'</div>'+lab;
    return el;
  }
  function fit(){var h=document.querySelector('header h1');if(!h)return;var t=function(){h.classList.toggle('long',h.textContent.length>55)};t();new MutationObserver(t).observe(h,{childList:true,characterData:true,subtree:true})}
  function mount(){document.body.appendChild(side(false));document.body.appendChild(side(true));fit()}
  if(document.body)mount();else document.addEventListener('DOMContentLoaded',mount);
})();
