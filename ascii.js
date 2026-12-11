/* Arga Café, template 3: "ASCII Art". Independent of the other two templates: its own CSS (scoped), DOM and JS. */
(function(){
"use strict";
if(window.argaAscii)return;
var GOLD="#f2b632",WHITE="#f4efe6",KEY="arga_asc_mus";
var root=null,route="home",lastLang="",raf=0,typed=false,obs=null,P=null,ms=null,eqT=0,heroArt=null,steam=null;
function cfg(){return Object.assign({mus:1,tracks:["midnight","rain","espresso","dusk"],def:"midnight",vol:55},SITE.asc||{})}
function T3(a,b,c){return L(a,b,c)}
function reduce(){return window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches}

var CSS='body.tpl-ascii header.top,body.tpl-ascii #home,body.tpl-ascii nav.bottom,body.tpl-ascii .nav-pv,body.tpl-ascii #annBar{display:none!important}'+
'html.asc-pre header.top,html.asc-pre #home,html.asc-pre nav.bottom{display:none!important}'+
'body.tpl-ascii{background:#050403!important;color:#f4efe6;max-width:none!important;width:100%;margin:0!important;padding-bottom:0!important}'+
'#asc{--g:#f2b632;--w:#f4efe6;--d:#9a8a66;position:relative;min-height:100vh;background:#050403 radial-gradient(rgba(244,239,230,.1) 1px,transparent 1.2px) 0 0/9px 9px;color:var(--w);font-family:inherit;overflow-x:hidden;-webkit-tap-highlight-color:transparent}'+
'#asc *{box-sizing:border-box}#asc a{color:inherit;text-decoration:none}#asc button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;padding:0}'+
'#asc canvas{display:block;width:100%;height:auto}'+
'#asc .a-ann{display:flex;align-items:center;justify-content:center;gap:10px;padding:7px 12px;background:rgba(242,182,50,.14);border-bottom:1px dashed rgba(242,182,50,.6);font-size:13px;color:var(--g);text-align:center}'+
'#asc .a-ann[hidden]{display:none}'+
'#asc .a-top{position:sticky;top:0;z-index:20;display:flex;align-items:center;gap:18px;padding:10px 22px;background:rgba(5,4,3,.88);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-bottom:1.5px dashed rgba(242,182,50,.75)}'+
'#asc .a-logo{display:flex;align-items:center;gap:8px;flex:none;cursor:pointer}#asc .a-logo canvas{width:34px}'+
'#asc .a-brand{font-family:Georgia,"Times New Roman",serif;font-style:italic;font-weight:700;font-size:24px;letter-spacing:.3px}#asc .a-brand i{color:var(--g)}'+
'#asc .a-nav{display:flex;align-items:center;flex:1;justify-content:center;gap:0;min-width:0}'+
'#asc .a-nav a{position:relative;padding:8px 16px;font-size:15px;white-space:nowrap;opacity:.88;cursor:pointer}'+
'#asc .a-nav a+a:before{content:"";position:absolute;inset-inline-start:0;top:30%;bottom:30%;border-inline-start:1.5px dotted rgba(242,182,50,.7)}'+
'#asc .a-nav a.on{color:var(--g);opacity:1}#asc .a-nav a.on:after{content:"";position:absolute;inset-inline:12px;bottom:0;border-bottom:2px solid var(--g)}'+
'#asc .a-tools{display:flex;align-items:center;gap:6px;flex:none}'+
'#asc .a-tools button{display:inline-flex;align-items:center;gap:7px;padding:7px 10px;border-radius:10px;font-size:14px}#asc .a-tools button:hover,#asc .a-tools button:focus-visible{background:rgba(242,182,50,.14);outline:0}'+
'#asc .a-tools svg{width:22px;height:22px;stroke:currentColor;fill:none;stroke-width:1.7}'+
'#asc .eq{font-family:ui-monospace,Menlo,monospace;letter-spacing:-1px;color:var(--g);min-width:34px;text-align:center}'+
'#asc .a-tp{position:fixed;z-index:40;min-width:190px;padding:6px;border:1.5px dashed var(--g);border-radius:14px;background:rgba(8,6,3,.97);box-shadow:0 14px 40px #000c}#asc .a-tp[hidden]{display:none}'+
'#asc .a-tp button{display:flex;align-items:center;gap:10px;width:100%;padding:10px 12px;border-radius:10px;font-size:15px;text-align:start;white-space:nowrap}#asc .a-tp button:hover,#asc .a-tp button:focus-visible{background:rgba(242,182,50,.14);outline:0}#asc .a-tp button.on{color:var(--g)}#asc .a-tp .ck{margin-inline-start:auto;opacity:0}#asc .a-tp button.on .ck{opacity:1}'+
'#asc .a-mp{position:absolute;z-index:30;inset-inline-end:16px;top:62px;width:min(320px,calc(100vw - 24px));padding:14px;border:1.5px dashed var(--g);border-radius:14px;background:rgba(8,6,3,.97);box-shadow:0 14px 40px #000c}'+
'#asc .a-mp[hidden]{display:none}#asc .a-mp h4{margin:0 0 8px;font-size:14px;color:var(--g)}'+
'#asc .a-mp .trk{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;padding:8px 10px;border-radius:9px;text-align:start;font-size:14px}#asc .a-mp .trk.on{background:rgba(242,182,50,.16);color:var(--g)}'+
'#asc .a-mp .pp{width:100%;margin:8px 0;padding:10px;border:1.5px solid var(--g);border-radius:11px;color:var(--g);font-weight:700}'+
'#asc .a-mp input[type=range]{width:100%;accent-color:var(--g)}#asc .a-mp small{display:block;color:var(--d);margin-top:6px;font-size:12px;line-height:1.7}'+
'#asc .pg{display:none;padding:0 22px 30px;animation:aIn .45s ease both}#asc .pg.on{display:block}'+
'@keyframes aIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}'+
'#asc .hero{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:10px;padding:34px 0 22px;border-bottom:1.5px dashed rgba(242,182,50,.55)}'+
'#asc .hero .txt{display:flex;flex-direction:column;gap:16px;align-items:flex-start}#asc .hero .ttl{width:min(560px,100%);direction:ltr}'+
'#asc .tag{font-size:clamp(20px,3vw,32px);min-height:1.5em}#asc .tag u{display:inline-block;width:.5ch;border:0;border-bottom:2px solid var(--g);animation:aBl 1s steps(1) infinite;margin-inline-start:2px}'+
'@keyframes aBl{50%{opacity:0}}'+
'#asc .cta{display:inline-flex;align-items:center;gap:12px;padding:13px 26px;border:2px dashed var(--g);border-radius:12px;font-size:18px;font-weight:700;transition:.25s;cursor:pointer}#asc .cta:hover{background:rgba(242,182,50,.16);transform:translateY(-2px)}'+
'#asc .art{position:relative;direction:ltr;max-width:520px;justify-self:center;width:100%}#asc .art .stm{position:absolute;pointer-events:none}'+
'#asc .cards{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:22px}'+
'#asc .card{position:relative;display:flex;flex-direction:column;align-items:center;gap:10px;padding:16px 14px 18px;border:1.5px dashed rgba(242,182,50,.8);border-radius:16px;background:rgba(10,8,5,.55);text-align:center}'+
'#asc .card h3{margin:0;display:flex;align-items:center;gap:10px;font-size:19px;color:var(--g)}#asc .card h3 canvas{width:30px}'+
'#asc .card p{margin:0;color:var(--d);font-size:14px;line-height:1.8}#asc .card .ico{width:110px}'+
'#asc .mini{display:flex;justify-content:space-around;gap:6px;width:100%}#asc .mini div{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:13px;min-width:0}'+
'#asc .mini img,#asc .mini span.em{width:62px;height:62px;border-radius:50%;object-fit:cover;border:1.5px dashed rgba(244,239,230,.65);display:flex;align-items:center;justify-content:center;font-size:28px;background:#14100a}'+
'#asc .mini b{color:var(--g);font-weight:600;font-size:12.5px}#asc .mini s{opacity:.5}'+
'#asc .btn{display:inline-flex;align-items:center;gap:8px;padding:9px 18px;border:1.5px dashed var(--g);border-radius:999px;color:var(--g);font-size:14px;transition:.25s;cursor:pointer}#asc .btn:hover{background:rgba(242,182,50,.16)}'+
'#asc .h2{display:flex;align-items:center;gap:14px;margin:28px 0 14px;font-size:clamp(24px,4vw,36px);color:var(--w)}#asc .h2:after{content:"";flex:1;border-bottom:2px dotted rgba(242,182,50,.7)}'+
'#asc .chips{display:flex;gap:8px;overflow-x:auto;padding:4px 0 12px;scrollbar-width:none}#asc .chips::-webkit-scrollbar{display:none}'+
'#asc .chip{flex:none;padding:8px 16px;border:1.5px dashed rgba(242,182,50,.6);border-radius:999px;font-size:14px;white-space:nowrap}#asc .chip.on{background:var(--g);color:#111;border-style:solid;font-weight:700}'+
'#asc .srch{width:100%;max-width:420px;padding:11px 16px;border:1.5px dashed rgba(242,182,50,.7);border-radius:12px;background:rgba(0,0,0,.4);color:var(--w);font:inherit;font-size:15px;outline:0;margin-bottom:10px}#asc .srch:focus{border-style:solid;border-color:var(--g)}'+
'#asc .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:16px}'+
'#asc .mi{position:relative;display:flex;flex-direction:column;gap:6px;padding:10px 10px 14px;border:1.5px dashed rgba(242,182,50,.7);border-radius:14px;background:rgba(10,8,5,.6);cursor:pointer;transition:.25s;text-align:start}#asc .mi:hover,#asc .mi:focus-visible{transform:translateY(-3px);border-style:solid;outline:0}'+
'#asc .mi:before,#asc .mi:after{content:"+";position:absolute;color:var(--g);font:12px ui-monospace,monospace;line-height:1}#asc .mi:before{top:-7px;inset-inline-start:-4px;background:#050403}#asc .mi:after{bottom:-7px;inset-inline-end:-4px;background:#050403}'+
'#asc .mi .ph{position:relative;aspect-ratio:1/1;border-radius:10px;overflow:hidden;background:#14100a;display:flex;align-items:center;justify-content:center;font-size:54px}#asc .mi .ph img{width:100%;height:100%;object-fit:cover}'+
'#asc .mi .nm{font-weight:700;font-size:16px}#asc .mi .ds{color:var(--d);font-size:13px;line-height:1.6;min-height:1.6em}#asc .mi .pr{color:var(--g);font-weight:700;font-size:15px}#asc .mi .pr s{color:var(--d);font-weight:400;margin-inline-end:6px}'+
'#asc .mi .tg{position:absolute;top:16px;inset-inline-start:16px;z-index:2;background:var(--g);color:#111;padding:2px 9px;border-radius:999px;font-size:12px;font-weight:700}'+
'#asc .mi.off{opacity:.5}#asc .mi.off .ph:after{content:attr(data-off);position:absolute;background:#000a;padding:4px 12px;border-radius:8px;font-size:14px}'+
'#asc .gm{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:16px}#asc .gm .card{cursor:pointer;transition:.25s}#asc .gm .card:hover{transform:translateY(-3px);border-style:solid}'+
'#asc .info{display:grid;grid-template-columns:1fr 1fr;gap:22px;align-items:center}#asc .rows{display:flex;flex-direction:column;gap:10px}'+
'#asc .row{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border:1.5px dashed rgba(242,182,50,.55);border-radius:12px;font-size:16px;line-height:1.7}#asc .row b{color:var(--g)}'+
'#asc .acts{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}'+
'#asc .a-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin:0 22px;padding:16px 0 26px;border-top:1.5px dashed rgba(242,182,50,.75);font-size:14px;color:var(--d)}#asc .a-foot .mid{color:var(--w);letter-spacing:.3px}'+
'#asc .a-foot .heart{color:var(--g)}#asc .rv{opacity:0;transform:translateY(14px);transition:opacity .6s ease,transform .6s ease}#asc .rv.in{opacity:1;transform:none}'+
'#asc .ig{display:inline-flex;align-items:center;gap:8px;direction:ltr}#asc .ig svg{width:22px;height:22px;stroke:var(--w);fill:none;stroke-width:1.8}'+
'@media(max-width:900px){#asc .a-top{flex-wrap:wrap;gap:8px 12px;padding:8px 12px}#asc .a-nav{order:3;flex:1 0 100%;justify-content:flex-start;overflow-x:auto;scrollbar-width:none}#asc .a-nav::-webkit-scrollbar{display:none}#asc .a-nav a{padding:8px 12px;font-size:14px}#asc .a-brand{font-size:21px}#asc .a-tools{margin-inline-start:auto}#asc .a-tools .tx{display:none}'+
'#asc .pg{padding:0 12px 24px}#asc .hero{grid-template-columns:1fr;padding:18px 0}#asc .hero .art{order:-1;max-width:420px}#asc .hero .txt{align-items:center;text-align:center}#asc .cards{grid-template-columns:1fr 1fr;gap:12px}#asc .info{grid-template-columns:1fr}#asc .a-foot{margin:0 12px;justify-content:center;text-align:center}#asc .a-mp{top:104px;inset-inline-end:8px}}'+
'@media(max-width:480px){#asc .a-nav a{padding:8px 6px;font-size:13px}#asc .a-nav a+a:before{top:34%;bottom:34%}#asc .cards{grid-template-columns:1fr}#asc .grid{grid-template-columns:repeat(2,1fr);gap:10px}#asc .mi{padding:8px 8px 11px}#asc .mi .nm{font-size:14px}#asc .mi .ph{font-size:40px}#asc .gm{grid-template-columns:1fr 1fr;gap:10px}}'+
'@media(max-width:340px){#asc .a-nav a{padding:8px 4px;font-size:12px}#asc .a-brand{font-size:18px}}'+
'@media(prefers-reduced-motion:reduce){#asc *{animation:none!important;transition:none!important}#asc .rv{opacity:1;transform:none}}';

function dots(cv,gw,gh,paint){
  var off=document.createElement("canvas");off.width=gw;off.height=gh;
  var g=off.getContext("2d",{willReadFrequently:true}),x=cv.getContext("2d"),api={};
  api.size=function(){var dpr=Math.min(2,window.devicePixelRatio||1),w=cv.clientWidth||gw*3;cv.width=Math.max(8,Math.round(w*dpr));cv.height=Math.max(8,Math.round(cv.width*gh/gw))};
  api.draw=function(t){
    g.clearRect(0,0,gw,gh);paint(g,t||0,gw,gh);
    var d=g.getImageData(0,0,gw,gh).data,cw=cv.width/gw,wp=new Path2D(),gp=new Path2D();
    x.clearRect(0,0,cv.width,cv.height);
    for(var j=0;j<gh;j++)for(var i=0;i<gw;i++){
      var k=(j*gw+i)*4,a=d[k+3];if(a<28)continue;
      var r=cw*(.12+.36*a/255),cx=(i+.5)*cw,cy=(j+.5)*cw,p=(d[k]>190&&d[k+2]<130)?gp:wp;
      p.moveTo(cx+r,cy);p.arc(cx,cy,r,0,6.2832);
    }
    x.fillStyle=WHITE;x.fill(wp);x.fillStyle=GOLD;x.fill(gp);
  };
  api.size();api.draw(0);return api;
}
var W_="rgba(244,239,230,",G_="rgba(242,182,50,";
function ell(g,cx,cy,rx,ry,col,rot){g.beginPath();g.ellipse(cx,cy,rx,ry,rot||0,0,6.2832);g.fillStyle=col;g.fill()}
function bean(g,x,y,r,rot,a){g.save();g.translate(x,y);g.rotate(rot);ell(g,0,0,r*.72,r,G_+a+")");g.globalCompositeOperation="destination-out";g.lineWidth=Math.max(.9,r*.18);g.beginPath();g.moveTo(0,-r*.9);g.bezierCurveTo(r*.5,-r*.3,-r*.5,r*.3,0,r*.9);g.stroke();g.restore()}
function paintArt(g,t,gw,gh){
  for(var i=0;i<gw;i+=1){var y=gh-6+Math.sin(i*.22)*2.2+Math.sin(i*.07)*3;for(var k=0;k<3;k++){if(((i*7+k*13)%5)<3)ell(g,i,y+k*2,.55,.55,G_+(.35-k*.08)+")")}}
  ell(g,50,70,42,8.5,W_+".38)");ell(g,50,68.5,31,5.5,W_+".75)");
  g.lineWidth=1.6;g.strokeStyle=W_+".95)";g.beginPath();g.ellipse(50,70,42,8.5,0,0,6.2832);g.stroke();
  var gr=g.createLinearGradient(0,38,0,68);gr.addColorStop(0,W_+".98)");gr.addColorStop(1,W_+".45)");
  g.beginPath();g.moveTo(24,39);g.bezierCurveTo(24,58,35,69,50,69);g.bezierCurveTo(65,69,76,58,76,39);g.closePath();g.fillStyle=gr;g.fill();
  g.lineWidth=3.6;g.strokeStyle=W_+".95)";g.beginPath();g.arc(79,47,10.5,-1.3,1.55);g.stroke();
  ell(g,50,39,27,7,W_+".95)");ell(g,50,40.5,23.5,5.2,G_+".95)");
  g.globalCompositeOperation="destination-out";ell(g,50,40.5,17,3,"rgba(0,0,0,.35)");g.globalCompositeOperation="source-over";
  bean(g,50,55,7.5,.45,.95);
  ell(g,90,10,8,8,G_+".95)");g.globalCompositeOperation="destination-out";ell(g,94,8,7.5,7.5,"#000");g.globalCompositeOperation="source-over";
  [[8,12,5,.5],[86,32,4.5,-.7],[12,60,4.4,.9],[93,56,5,-.2],[70,9,3.8,.3],[24,26,3.4,-.9],[6,38,3.2,.2]].forEach(function(b){bean(g,b[0],b[1],b[2],b[3],.85)});
  for(var s=0;s<26;s++){var sx=(s*37+11)%gw,sy=(s*53+7)%(gh-14);if(sx>20&&sx<82&&sy>34)continue;ell(g,sx,sy,.55,.55,W_+(.3+((s*7)%5)/10)+")")}
}
function paintSteam(g,t,gw,gh){
  for(var s=0;s<3;s++){
    var cx=gw*(.2+.3*s),ph=s*1.9;
    g.lineWidth=3.2-s*.4;g.lineCap="round";g.strokeStyle=W_+(.95-s*.12)+")";g.beginPath();
    for(var y=gh-1;y>=0;y--){var u=1-y/gh,x=cx+Math.sin(u*8+t*1.6+ph)*(1.2+u*2.8);if(y===gh-1)g.moveTo(x,y);else g.lineTo(x,y)}
    g.stroke();
  }
  g.globalCompositeOperation="destination-in";var fg=g.createLinearGradient(0,0,0,gh);fg.addColorStop(0,"rgba(0,0,0,0)");fg.addColorStop(.35,"rgba(0,0,0,.9)");fg.addColorStop(1,"#000");g.fillStyle=fg;g.fillRect(0,0,gw,gh);g.globalCompositeOperation="source-over";
}
function paintTitle(g,t,gw,gh){
  g.font="700 20px Georgia,'Times New Roman',serif";g.textBaseline="alphabetic";
  var a="Arga ",b="Café",wa=g.measureText(a).width,wb=g.measureText(b).width,sz=Math.floor(20*(gw-4)/(wa+wb));
  g.font="italic 700 "+sz+"px Georgia,'Times New Roman',serif";wa=g.measureText(a).width;wb=g.measureText(b).width;
  var x0=(gw-(wa+wb))/2,y=gh*.8;g.fillStyle=W_+"1)";g.fillText(a,x0,y);g.fillStyle=G_+"1)";g.fillText(b,x0+wa,y);
}
function stroke(g,col,w){g.lineWidth=w;g.strokeStyle=col;g.lineJoin="round";g.lineCap="round"}
var ICON={
 cup:function(g){stroke(g,W_+".95)",2.2);g.beginPath();g.moveTo(6,10);g.lineTo(6,17);g.quadraticCurveTo(6,23,13,23);g.quadraticCurveTo(20,23,20,17);g.lineTo(20,10);g.closePath();g.stroke();g.beginPath();g.arc(21,15,3.4,-1.4,1.4);g.stroke();ell(g,13,11,7,2,G_+".9)");stroke(g,G_+".95)",1.6);g.beginPath();g.moveTo(10,4);g.quadraticCurveTo(12,1,10,-1);g.stroke();g.beginPath();g.moveTo(16,5);g.quadraticCurveTo(18,2,16,0);g.stroke()},
 game:function(g){stroke(g,W_+".95)",2.1);g.beginPath();g.moveTo(5,10);g.bezierCurveTo(5,7,8,7,10,8);g.lineTo(18,8);g.bezierCurveTo(20,7,23,7,23,10);g.lineTo(25,19);g.bezierCurveTo(26,22,23,23,21,21);g.lineTo(19,18);g.lineTo(9,18);g.lineTo(7,21);g.bezierCurveTo(5,23,2,22,3,19);g.closePath();g.stroke();stroke(g,G_+".95)",2);g.beginPath();g.moveTo(9,11);g.lineTo(9,15);g.moveTo(7,13);g.lineTo(11,13);g.stroke();ell(g,19,12,1.3,1.3,G_+"1)");ell(g,21.5,14.5,1.3,1.3,G_+"1)")},
 sudoku:function(g){stroke(g,W_+".95)",2);g.strokeRect(4,4,20,20);stroke(g,W_+".8)",1.2);g.beginPath();g.moveTo(10.6,4);g.lineTo(10.6,24);g.moveTo(17.3,4);g.lineTo(17.3,24);g.moveTo(4,10.6);g.lineTo(24,10.6);g.moveTo(4,17.3);g.lineTo(24,17.3);g.stroke();ell(g,7.3,7.3,1.6,1.6,G_+"1)");ell(g,14,14,1.6,1.6,G_+"1)");ell(g,20.6,20.6,1.6,1.6,G_+"1)")},
 info:function(g){stroke(g,W_+".95)",2.2);g.beginPath();g.arc(14,14,10,0,6.2832);g.stroke();stroke(g,G_+".98)",2.6);g.beginPath();g.moveTo(14,12);g.lineTo(14,20);g.stroke();ell(g,14,8.2,1.6,1.6,G_+"1)")},
 pin:function(g){stroke(g,W_+".95)",2.2);g.beginPath();g.moveTo(14,25);g.bezierCurveTo(5,15,5,13,5,11);g.arc(14,11,9,Math.PI,0);g.bezierCurveTo(23,13,23,15,14,25);g.closePath();g.stroke();ell(g,14,11,3.4,3.4,G_+"1)")},
 moon:function(g){ell(g,14,14,10,10,G_+".95)");g.globalCompositeOperation="destination-out";ell(g,18.5,11.5,9,9,"#000");g.globalCompositeOperation="source-over";ell(g,22,20,1.2,1.2,W_+"1)");ell(g,8,5,1,1,W_+"1)")},
 mirror:function(g){stroke(g,W_+".95)",2.2);g.beginPath();g.ellipse(14,11,7.5,9.5,0,0,6.2832);g.stroke();stroke(g,G_+".95)",2.6);g.beginPath();g.moveTo(14,21);g.lineTo(14,26);g.stroke();stroke(g,W_+".6)",1.2);g.beginPath();g.moveTo(10,7);g.lineTo(12,5);g.stroke()},
 pen:function(g){stroke(g,W_+".95)",2.2);g.beginPath();g.moveTo(5,23);g.lineTo(7,17);g.lineTo(19,5);g.lineTo(23,9);g.lineTo(11,21);g.closePath();g.stroke();stroke(g,G_+".95)",2.2);g.beginPath();g.moveTo(16,8);g.lineTo(20,12);g.stroke()}
};
function icon(cv,name){return dots(cv,28,28,function(g){(ICON[name]||ICON.game)(g)})}

function E(s){return eh(s==null?"":s)}
function gamesList(){
  var a=[],o=Array.isArray(SITE.ord)?SITE.ord:[];
  var has={m:SITE.mir!==0,s:SITE.sud!==0,n:SITE.nf!==0&&!!SITE.nfApi&&!!window.openNameFamily,d:SITE.dg!==0&&typeof DG_URL!=="undefined"&&/^https:\/\//.test(DG_URL),l:true};
  var def={m:["Mirror","mirror",T3("آینه","Mirror","Mirror")],s:["Sudoku","sudoku",T3("یک چالش فکری جذاب","A fun brain challenge","ئاستەنگێکی بیرکردنەوەی خۆش")],n:[T3("اسم و شهرت","Name & Family","ناو و ناسناو"),"pen",T3("بازی حروف و کلمات","A word game","یاریی پیت و وشە")],d:["Draw & Guess","pen",T3("بکش و حدس بزن","Draw and guess","بکێشە و حەدس بکە")],l:["Anyone There?","moon",T3("کسی اونجاست؟","Is anyone there?","کەسێک لەوێیە؟")]};
  o.concat(["n","d","l","m","s"]).forEach(function(k){if(has[k]&&a.indexOf(k)<0)a.push(k)});
  return a.map(function(k){var d=def[k];return {k:k,t:d[0]||"Game",ic:d[1],s:d[2]}});
}
function launch(k){
  var p=document.createElement("div");p.id="pick";p.style.cssText="position:fixed;left:-999px;top:0;opacity:0;pointer-events:none";
  p.innerHTML='<button data-pk="'+k+'"></button>';document.body.appendChild(p);
  try{p.firstChild.click()}catch(e){}
  setTimeout(function(){var q=document.getElementById("pick");if(q&&q.parentNode)q.remove()},50);
}
function topItems(){
  var want=["لته","آمریکانو","کاپوچینو"],out=[];
  want.forEach(function(n){var i=ITEMS.find(function(x){return x.n===n&&x.img&&!x.off});if(i)out.push(i)});
  if(out.length<3)ITEMS.forEach(function(i){if(out.length<3&&i.img&&!i.off&&out.indexOf(i)<0)out.push(i)});
  return out;
}
function phHtml(i){return i.img?'<img loading="lazy" decoding="async" alt="" src="'+E(i.img)+'" onerror="this.remove()">':'<span>'+E(i.e||"☕")+'</span>'}
function navItems(){return[["home",T3("خانه","Home","ماڵەوە")],["menu",T3("منوی کافه","Menu","مێنیو")],["games",T3("بازی‌ها","Games","یاریەکان")],["about",T3("درباره ما","About","دەربارە")],["contact",T3("تماس با ما","Contact","پەیوەندی")]]}

function build(){
  lastLang=LANG;var cf=cfg(),nav=navItems(),mus=cf.mus!==0,gl=gamesList(),top=topItems();
  var igs='<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor"/></svg>';
  var G='<svg viewBox="0 0 48 48" style="fill:initial;stroke:none;width:20px;height:20px"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.5-4.1 7-10.2 7-17.6z"/><path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>';
  var h='<div class="a-ann" hidden></div>'+
  '<header class="a-top"><a class="a-logo" data-go="home" role="button" tabindex="0" aria-label="Arga Café"><canvas data-ic="cup" width="28" height="28"></canvas><b class="a-brand">Arga <i>Café</i></b></a>'+
  '<nav class="a-nav" aria-label="main">'+nav.map(function(n){return'<a data-go="'+n[0]+'" role="button" tabindex="0" class="'+(n[0]===route?"on":"")+'">'+E(n[1])+'</a>'}).join("")+'<a data-act="tpl" role="button" tabindex="0" aria-haspopup="true" aria-expanded="false">'+E(T3("تم ها","Templates","قاڵبەکان"))+' ▾</a></nav>'+
  '<div class="a-tools"><button data-act="search" aria-label="'+E(T3("جستجو","Search","گەڕان"))+'"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg></button>'+
  '<button data-act="login" aria-label="'+E(T3("ورود با گوگل","Sign in with Google","چوونەژوورەوە بە گووگڵ"))+'">'+G+'<span class="tx" data-lg></span></button>'+
  (mus?'<button data-act="music" aria-label="'+E(T3("موسیقی","Music","میوزیک"))+'"><span class="eq">♪</span></button>':'')+
  '<button data-act="lang" aria-label="language"><span class="tx" style="font-weight:700">'+(LANG==="fa"?"EN":LANG==="en"?"کو":"فا")+'</span></button></div>'+
  (mus?'<div class="a-mp" hidden></div>':'')+'<div class="a-tp" hidden></div></header>'+
  '<main>'+
  '<section class="pg" data-p="home"><div class="hero"><div class="txt"><canvas class="ttl" data-ic="title" width="110" height="24"></canvas><div class="tag"><span data-tag></span><u></u></div><a class="cta" data-go="menu" role="button" tabindex="0">'+E(T3("مشاهده منو","View menu","بینینی مێنیو"))+' ☕</a></div>'+
   '<div class="art"><canvas data-ic="art" width="100" height="84"></canvas><canvas class="stm" data-ic="steam" width="40" height="30" style="left:30%;top:2%;width:40%"></canvas></div></div>'+
   '<div class="cards">'+
   '<div class="card rv"><h3><canvas data-ic="cup" width="28" height="28"></canvas>'+E(T3("منوی کافه","Café menu","مێنیوی کافێ"))+'</h3><div class="mini">'+top.map(function(i){return'<div>'+(i.img?'<img loading="lazy" alt="" src="'+E(i.img)+'" onerror="this.remove()">':'<span class="em">'+E(i.e||"☕")+'</span>')+'<span>'+E(nm(i))+'</span><b>'+priceH(i)+'</b></div>'}).join("")+'</div><a class="btn" data-go="menu" role="button" tabindex="0">'+E(T3("مشاهده کل منو","See full menu","بینینی هەموو مێنیو"))+' ›</a></div>'+
   (gl.length?'<div class="card rv"><h3><canvas data-ic="game" width="28" height="28"></canvas>'+E(T3("بازی و سرگرمی","Games & fun","یاری و کات‌بەسەربردن"))+'</h3><p>'+E(T3("سرگرمی و تفریح در آرگا","Fun and games at Arga","یاری و کات‌بەسەربردن لە ئارگا"))+'</p><a class="btn" data-go="games" role="button" tabindex="0">'+E(T3("مشاهده بازی‌ها","See games","بینینی یاریەکان"))+' ›</a></div>':'')+
   '<div class="card rv"><h3><canvas data-ic="info" width="28" height="28"></canvas>'+E(T3("درباره ما","About us","دەربارەی ئێمە"))+'</h3><p>'+E(T3("آشنایی با آرگا کافه","Get to know Arga Café","ناسینی ئارگا کافێ"))+'</p><a class="btn" data-go="about" role="button" tabindex="0">'+E(T3("بیشتر بدانید","Learn more","زیاتر بزانە"))+' ›</a></div>'+
   '<div class="card rv"><h3><canvas data-ic="pin" width="28" height="28"></canvas>'+E(T3("آدرس","Address","ناونیشان"))+'</h3><p>'+E(nI("address"))+'</p><a class="btn" data-go="contact" role="button" tabindex="0">'+E(T3("موقعیت و تماس","Location & contact","شوێن و پەیوەندی"))+' ›</a></div>'+
   '</div></section>'+
  '<section class="pg" data-p="menu"><div class="h2">'+E(T3("منوی کافه","Café menu","مێنیوی کافێ"))+'</div><input class="srch" type="search" data-q placeholder="'+E(T3("جستجو در منو...","Search the menu...","گەڕان لە مێنیو..."))+'"><div class="chips" data-chips></div><div class="grid" data-grid></div></section>'+
  '<section class="pg" data-p="games"><div class="h2">'+E(T3("بازی و سرگرمی","Games & fun","یاری و کات‌بەسەربردن"))+'</div><div class="gm">'+(gl.length?gl.map(function(g){return'<div class="card" data-game="'+g.k+'" role="button" tabindex="0"><canvas class="ico" data-ic="'+g.ic+'" width="28" height="28"></canvas><h3>'+E(g.t)+'</h3><p>'+E(g.s)+'</p><span class="btn">'+E(T3("شروع بازی","Play","دەستپێکردن"))+' ›</span></div>'}).join(""):'<p>'+E(T3("بازی‌ها به‌زودی اضافه می‌شن.","Games are coming soon.","یاریەکان بەم زووانە زیاد دەکرێن."))+'</p>')+'</div></section>'+
  '<section class="pg" data-p="about"><div class="h2">'+E(T3("درباره ما","About us","دەربارەی ئێمە"))+'</div><div class="info"><div class="art" style="max-width:360px"><canvas data-ic="aboutcup" width="100" height="84"></canvas></div><div class="rows">'+
   '<div class="row">☕ <div><b>'+E(nI("name"))+'</b><br>'+E(T3("جایی برای لحظه‌های خوب ...","A place for good moments ...","شوێنێک بۆ ساتە خۆشەکان ..."))+'</div></div>'+
   '<div class="row">🕗 <div>'+E(nI("hours"))+'</div></div><div class="row">📍 <div>'+E(nI("address"))+'</div></div>'+
   '</div></div></section>'+
  '<section class="pg" data-p="contact"><div class="h2">'+E(T3("تماس با ما","Contact us","پەیوەندیمان پێوە بکە"))+'</div><div class="info"><div class="art" style="max-width:300px"><canvas data-ic="pin" width="28" height="28"></canvas></div><div class="rows">'+
   '<div class="row">📍 <div>'+E(nI("address"))+'</div></div><div class="row">🕗 <div>'+E(nI("hours"))+'</div></div><div class="row">📞 <div dir="ltr">'+E(INFO.phone)+'</div></div>'+
   '<div class="acts"><a class="btn" href="'+E(safeUrl(INFO.map))+'" target="_blank" rel="noopener">📍 '+E(T3("مسیریابی","Directions","ڕێنیشاندەر"))+'</a><a class="btn" href="'+E(telHref())+'">📞 '+E(T3("تماس","Call","پەیوەندی"))+'</a>'+(waNumber().length>=8?'<a class="btn" href="https://wa.me/'+waNumber()+'" target="_blank" rel="noopener">💬 WhatsApp</a>':'')+'<a class="btn" href="'+E(igUrl())+'" target="_blank" rel="noopener">📸 Instagram</a></div></div></div></section>'+
  '</main>'+
  '<footer class="a-foot"><a class="ig" href="'+E(igUrl())+'" target="_blank" rel="noopener">'+igs+'<span>@'+E(INFO.instagram)+'</span></a><span class="mid">Arga Café &nbsp;•&nbsp; Coffee &nbsp;•&nbsp; Games &nbsp;•&nbsp; Fun</span><span>'+E(T3("با آرگا، متفاوت تجربه کنید ...","Experience it differently, with Arga ...","لەگەڵ ئارگا، جیاواز تاقی بکەرەوە ..."))+' <span class="heart">♥</span></span></footer>';
  root.innerHTML=h;
  initCanvases();initMenu();dotImgs();initTag();paintDyn();showRoute(route,true);if(mus)initMusic();
}
function initCanvases(){
  root.querySelectorAll("canvas[data-ic]").forEach(function(cv){
    var n=cv.dataset.ic;
    if(n==="title")dots(cv,110,24,paintTitle);
    else if(n==="art")heroArt=dots(cv,100,84,paintArt);
    else if(n==="steam")steam=dots(cv,40,30,paintSteam);
    else if(n==="aboutcup")dots(cv,100,84,paintArt);
    else icon(cv,n);
  });
}
function initTag(){
  var t=root.querySelector("[data-tag]"),txt=T3("جایی برای لحظه‌های خوب ...","A place for good moments ...","شوێنێک بۆ ساتە خۆشەکان ...");
  if(typed||reduce()){t.textContent=txt;var u=root.querySelector(".tag u");if(u)u.style.display="none";typed=true;return}
  var k=0;(function step(){if(!root||!root.contains(t))return;t.textContent=txt.slice(0,++k);if(k<txt.length)setTimeout(step,70);else typed=true})();
}
function dotImgs(){
  if(!root)return;
  [].forEach.call(root.querySelectorAll(".ph img,.mini img"),function(im){
    if(im.dataset.dt)return;im.dataset.dt=1;
    var mini=!!im.closest(".mini"),gw=mini?22:52;
    function go(){try{
      var o=document.createElement("canvas");o.width=o.height=gw;var g=o.getContext("2d",{willReadFrequently:true});
      var w=im.naturalWidth,h=im.naturalHeight;if(!w||!h)return;var m=Math.min(w,h);
      g.drawImage(im,(w-m)/2,(h-m)/2,m,m,0,0,gw,gw);
      var d=g.getImageData(0,0,gw,gw).data,S=mini?62:Math.max(120,im.parentNode.clientWidth||160),dpr=Math.min(2,window.devicePixelRatio||1),px=Math.round(S*dpr),cv=document.createElement("canvas");
      cv.width=cv.height=px;cv.className="dti";var x=cv.getContext("2d"),cw=px/gw;
      for(var j=0;j<gw;j++)for(var i=0;i<gw;i++){var k=(j*gw+i)*4,l=(.3*d[k]+.59*d[k+1]+.11*d[k+2])/255,r=cw*(.06+.4*l);
        if(l<.06)continue;x.beginPath();x.arc((i+.5)*cw,(j+.5)*cw,r,0,6.2832);x.fillStyle=l>.7?"rgba(242,182,50,"+(.5+.5*l)+")":"rgba(244,239,230,"+(.3+.7*l)+")";x.fill()}
      cv.style.cssText=mini?"width:62px;height:62px;border-radius:50%;background:#14100a;border:1.5px dashed rgba(244,239,230,.65)":"width:100%;height:100%;display:block";
      im.parentNode.replaceChild(cv,im);
    }catch(e){}}
    if(im.complete)go();else im.addEventListener("load",go);
  });
}
var curCat="all",curQ="";
function initMenu(){
  var chips=root.querySelector("[data-chips]");
  chips.innerHTML=CATS.map(function(c){var n=(LANG==="en"&&c.en)?c.en:(LANG==="ku"&&c.ku)?c.ku:c.t;return'<button class="chip'+(c.id===curCat?" on":"")+'" data-cat="'+E(c.id)+'">'+E((c.e?c.e+" ":"")+n)+'</button>'}).join("");
  paintGrid();
}
function paintGrid(){
  var g=root.querySelector("[data-grid]");if(!g)return;var q=curQ.trim().toLowerCase();
  var list=ITEMS.filter(function(i){return(curCat==="all"||i.c===curCat)&&(!q||(nm(i)+" "+i.n+" "+(ds(i)||"")).toLowerCase().indexOf(q)>-1)});
  g.innerHTML=list.length?list.map(function(i){return'<article class="mi'+(i.off?" off":"")+'" data-id="'+i.id+'" role="button" tabindex="0">'+(i.tag?'<span class="tg">'+E(i.tag)+'</span>':'')+'<div class="ph" data-off="'+E(T3("ناموجود","Unavailable","بەردەست نییە"))+'">'+phHtml(i)+'</div><div class="nm">'+E(nm(i))+'</div><div class="ds">'+E(ds(i)||"")+'</div><div class="pr">'+priceH(i)+'</div></article>'}).join(""):'<p>'+E(T3("موردی پیدا نشد.","Nothing found.","هیچ شتێک نەدۆزرایەوە."))+'</p>';
dotImgs();
}
function paintDyn(){
  var lg=root.querySelector("[data-lg]");if(lg)lg.textContent=DISC?T3("خروج","Sign out","چوونەدەرەوە"):T3("ورود با گوگل","Sign in with Google","چوونەژوورەوە بە گووگڵ");
  var a=document.getElementById("annBar"),b=root.querySelector(".a-ann");
  if(a&&b){var s=a.hidden?"":(a.firstChild&&a.firstChild.textContent)||"";if(s&&!b.dataset.x){b.hidden=false;b.innerHTML="<span></span><button type=\"button\" data-act=\"annx\" aria-label=\"close\">✕</button>";b.firstChild.textContent=s}else if(!s){b.hidden=true}}
}
function showRoute(r,keep){
  route=r;root.querySelectorAll(".pg").forEach(function(p){p.classList.toggle("on",p.dataset.p===r)});
  root.querySelectorAll(".a-nav a").forEach(function(a){a.classList.toggle("on",a.dataset.go===r)});
  if(!keep)window.scrollTo(0,0);if(r==="menu")paintGrid();reveal();
}
function reveal(){
  if(obs)obs.disconnect();var els=root.querySelectorAll(".pg.on .rv");
  if(!("IntersectionObserver" in window)||reduce()){els.forEach(function(e){e.classList.add("in")});return}
  obs=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");obs.unobserve(e.target)}})},{threshold:.12});
  els.forEach(function(e){obs.observe(e)});
}

function loadLofi(){return new Promise(function(ok,no){if(window.argaLofi)return ok();var s=document.createElement("script");s.src="lofi.js?v=1";s.onload=function(){ok()};s.onerror=function(){no(new Error("lofi"))};document.head.appendChild(s)})}
function loadMs(){var d={track:cfg().def,vol:cfg().vol};try{var j=JSON.parse(localStorage.getItem(KEY)||"{}");if(j.track)d.track=j.track;if(j.vol!=null)d.vol=j.vol}catch(e){}return d}
function saveMs(){try{localStorage.setItem(KEY,JSON.stringify({track:ms.track,vol:ms.vol}))}catch(e){}}
function initMusic(){var cf=cfg();ms=ms||loadMs();if(cf.tracks.indexOf(ms.track)<0)ms.track=cf.tracks[0]||"midnight";paintMusic()}
function trackName(id){var fb={midnight:["نیمه‌شب کافه","Midnight Café"],rain:["باران پشت پنجره","Rainy Window"],espresso:["اسپرسوی گرم","Warm Espresso"],dusk:["غروب جاز","Jazz Dusk"]}[id]||[id,id];return LANG==="en"?fb[1]:fb[0]}
function paintMusic(){
  var pn=root.querySelector(".a-mp");if(!pn)return;var cf=cfg(),st=P?P.state():"stopped",pl=st==="playing";
  pn.innerHTML='<h4>'+E(T3("موسیقی کافه (Lo-fi Jazz)","Café music (Lo-fi Jazz)","میوزیکی کافێ (Lo-fi Jazz)"))+'</h4>'+cf.tracks.map(function(id){return'<button class="trk'+(id===ms.track?" on":"")+'" data-trk="'+id+'"><span>'+E(trackName(id))+'</span><span>'+(id===ms.track&&pl?"▁▃▅":"♪")+'</span></button>'}).join("")+
   '<button class="pp" data-act="play">'+(pl?"⏸ ":"▶ ")+E(pl?T3("توقف","Pause","وەستان"):T3("پخش","Play","لێدان"))+'</button><label style="font-size:13px;color:var(--d)">'+E(T3("صدا","Volume","دەنگ"))+'<input type="range" min="0" max="100" value="'+ms.vol+'" data-vol></label><small>'+E(T3("موسیقی اورجینال و بدون کلام. فقط با اجازه‌ی خودت پخش می‌شه.","Original music, no vocals. Plays only when you press play.","میوزیکی ئۆریجیناڵ و بێ وشە. تەنها کاتێک دەیلێی کە خۆت بیەوێت."))+'</small>';
  var eq=root.querySelector('[data-act="music"] .eq');if(eq){clearInterval(eqT);if(pl){var fr=["▁▃▅","▃▅▂","▅▂▆","▂▆▃","▆▃▅"],k=0;eq.textContent=fr[0];eqT=setInterval(function(){eq.textContent=fr[++k%fr.length]},220)}else eq.textContent=st==="paused"?"❚❚":"♪"}
}
async function playTrack(id){
  try{await loadLofi();if(!P){P=new argaLofi.Player();P.onstate(function(){if(root)paintMusic()})}P.volume(ms.vol/100);await P.start(id)}catch(e){try{toast(T3("پخش موسیقی ممکن نشد.","Could not play music.","لێدانی میوزیک نەکرا."))}catch(x){}}
}
async function togglePlay(){
  if(!P||P.state()==="stopped"){await playTrack(ms.track);return}
  if(P.state()==="playing")await P.pause();else await P.resume();
}

function onClick(e){
  var t=e.target,go=t.closest("[data-go]");
  if(go){e.preventDefault();showRoute(go.dataset.go);return}
  var cat=t.closest("[data-cat]");if(cat){curCat=cat.dataset.cat;root.querySelectorAll(".chip").forEach(function(c){c.classList.toggle("on",c===cat)});paintGrid();return}
  var mi=t.closest(".mi");if(mi){openItem(+mi.dataset.id);return}
  var gm=t.closest("[data-game]");if(gm){launch(gm.dataset.game);return}
  var tp=t.closest("[data-tpl]");if(tp){var v=tp.dataset.tpl;closeTpl();if(v!=="ascii"&&window.argaSetTpl){window.scrollTo(0,0);window.argaSetTpl(v)}return}
  var tr=t.closest("[data-trk]");if(tr){ms.track=tr.dataset.trk;saveMs();playTrack(ms.track);paintMusic();return}
  var ac=t.closest("[data-act]");if(!ac)return;var a=ac.dataset.act;
  if(a==="search"){showRoute("menu");var q=root.querySelector("[data-q]");if(q)q.focus()}
  else if(a==="login"){try{openInfo();var b=document.getElementById("btnGoogle");if(b)b.click();closeLayer(document.getElementById("modal"))}catch(x){}}
  else if(a==="lang"){setLang(LANG==="fa"?"en":LANG==="en"?"ku":"fa")}
  else if(a==="music"){var mp=root.querySelector(".a-mp");if(mp){mp.hidden=!mp.hidden;if(!mp.hidden)paintMusic()}}
  else if(a==="play"){togglePlay()}
  else if(a==="tpl"){toggleTpl(ac)}
  else if(a==="annx"){var b2=root.querySelector(".a-ann");if(b2){b2.dataset.x="1";b2.hidden=true}}
}
function closeTpl(){var p=root&&root.querySelector(".a-tp"),b=root&&root.querySelector('[data-act="tpl"]');if(p)p.hidden=true;if(b)b.setAttribute("aria-expanded","false")}
function toggleTpl(btn){
  var p=root.querySelector(".a-tp");if(!p)return;
  if(!p.hidden){closeTpl();return}
  var mp=root.querySelector(".a-mp");if(mp)mp.hidden=true;
  p.innerHTML=[["default",T3("قالب پیش‌فرض","Default template","قاڵبی بنەڕەت")],["table",T3("قالب میز","Table template","قاڵبی مێز")],["ascii","ASCII Art"]].map(function(o){return'<button type="button" data-tpl="'+o[0]+'"'+(o[0]==="ascii"?' class="on"':'')+'><span>'+E(o[1])+'</span><span class="ck">✓</span></button>'}).join("");
  p.hidden=false;btn.setAttribute("aria-expanded","true");
  var r=btn.getBoundingClientRect(),w=p.offsetWidth||200,l=Math.min(Math.max(8,r.left+r.width/2-w/2),window.innerWidth-w-8);
  p.style.left=l+"px";p.style.top=(r.bottom+6)+"px";
}
function onKey(e){if(e.key==="Escape")closeTpl();if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches("[role=button]")){e.preventDefault();e.target.click()}}
function onInput(e){
  if(e.target.matches("[data-q]")){curQ=e.target.value;paintGrid()}
  else if(e.target.matches("[data-vol]")){ms.vol=+e.target.value;saveMs();if(P)P.volume(ms.vol/100)}
}
function onDoc(e){if(!document.body.contains(e.target))return;var tpn=root&&root.querySelector(".a-tp");if(tpn&&!tpn.hidden&&!e.target.closest(".a-tp")&&!e.target.closest('[data-act="tpl"]'))closeTpl();var mp=root&&root.querySelector(".a-mp");if(mp&&!mp.hidden&&!e.target.closest(".a-mp")&&!e.target.closest('[data-act="music"]'))mp.hidden=true}
var lastF=0;
function loop(now){
  raf=requestAnimationFrame(loop);
  if(!steam||document.hidden||route!=="home"||reduce())return;
  if(now-lastF<90)return;lastF=now;steam.draw(now/1000);
}
var _render=null,rz=0;
function onResize(){clearTimeout(rz);rz=setTimeout(function(){if(!root)return;if(heroArt){heroArt.size();heroArt.draw(0)}if(steam){steam.size();steam.draw(0)}},150)}
function start(){
  if(root)return;
  if(!document.getElementById("ascCss")){var st=document.createElement("style");st.id="ascCss";st.textContent=CSS;document.head.appendChild(st)}
  root=document.createElement("div");root.id="asc";document.body.appendChild(root);
  document.body.classList.add("tpl-ascii");document.documentElement.classList.remove("asc-pre");
  build();window.scrollTo(0,0);
  root.addEventListener("click",onClick);root.addEventListener("keydown",onKey);root.addEventListener("input",onInput);document.addEventListener("click",onDoc);
  addEventListener("resize",onResize);raf=requestAnimationFrame(loop);
  _render=window.render;window.render=function(){_render.apply(this,arguments);if(root){if(lastLang!==LANG){build()}else{paintDyn();if(route==="menu")paintGrid()}}};
}
function stop(){
  if(!root)return;
  cancelAnimationFrame(raf);clearInterval(eqT);if(P){try{P.stop()}catch(e){}P=null}
  removeEventListener("resize",onResize);document.removeEventListener("click",onDoc);
  if(_render){window.render=_render;_render=null}
  root.remove();root=null;heroArt=steam=null;
  document.body.classList.remove("tpl-ascii");document.documentElement.classList.remove("asc-pre");
  var st=document.getElementById("ascCss");if(st)st.remove();
}
window.argaAscii={start:start,stop:stop,active:function(){return!!root},route:function(r){if(root)showRoute(r)}};
})();
