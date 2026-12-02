/* Original procedural Lo-fi Jazz generator (Web Audio). No samples, no lyrics, no third-party material. */
(function(){
"use strict";
var NOTE=function(m){return 440*Math.pow(2,(m-69)/12)};
var IV={m7:[0,3,7,10],m9:[0,3,7,10,14],maj7:[0,4,7,11],maj9:[0,4,7,11,14],"7":[0,4,7,10],"13":[0,4,10,14,21],m11:[0,3,7,10,14,17],"7b9":[0,4,7,10,13]};
var TRACKS={
  midnight:{fa:"نیمه‌شب کافه",en:"Midnight Café",bpm:70,swing:.14,key:0,chords:[[2,"m9"],[7,"13"],[0,"maj9"],[9,"7b9"]],scale:[0,2,4,7,9],crackle:.02,mel:.55},
  rain:{fa:"باران پشت پنجره",en:"Rainy Window",bpm:62,swing:.17,key:3,chords:[[0,"maj9"],[9,"m9"],[2,"m9"],[7,"13"]],scale:[0,2,4,7,9],crackle:.028,mel:.45},
  espresso:{fa:"اسپرسوی گرم",en:"Warm Espresso",bpm:80,swing:.1,key:5,chords:[[2,"m9"],[7,"13"],[0,"maj9"],[0,"maj7"],[9,"m7"],[2,"m9"],[7,"13"],[0,"maj9"]],scale:[0,3,5,7,10],crackle:.016,mel:.6},
  dusk:{fa:"غروب جاز",en:"Jazz Dusk",bpm:68,swing:.15,key:7,chords:[[4,"m11"],[9,"7"],[2,"m9"],[7,"13"],[0,"maj9"],[9,"7b9"],[2,"m9"],[7,"13"]],scale:[0,2,3,7,9],crackle:.022,mel:.5}
};
function rng(seed){var a=seed>>>0;return function(){a=(a+0x6D2B79F5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
function hsh(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function noiseBuf(c){var n=c.sampleRate,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0),r=rng(7);for(var i=0;i<n;i++)d[i]=r()*2-1;return b}
function crackleBuf(c){var n=c.sampleRate*4,b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0),r=rng(11);for(var i=0;i<n;i++){d[i]=(r()*2-1)*.05;if(r()<.0007){var a=.3+r()*.7;for(var j=0;j<60&&i+j<n;j++)d[i+j]+=a*Math.exp(-j/9)*(r()<.5?-1:1)}}return b}
function impulse(c,sec,decay){var n=Math.floor(c.sampleRate*sec),b=c.createBuffer(2,n,c.sampleRate),r=rng(23);for(var ch=0;ch<2;ch++){var d=b.getChannelData(ch);for(var i=0;i<n;i++)d[i]=(r()*2-1)*Math.pow(1-i/n,decay)}return b}
function graph(c,vol){
  var g={c:c};
  g.master=c.createGain();g.master.gain.value=vol;
  g.comp=c.createDynamicsCompressor();g.comp.threshold.value=-20;g.comp.ratio.value=3;g.comp.attack.value=.01;g.comp.release.value=.25;
  g.tone=c.createBiquadFilter();g.tone.type="lowpass";g.tone.frequency.value=3600;g.tone.Q.value=.4;
  g.bus=c.createGain();g.bus.gain.value=.9;
  g.bus.connect(g.tone);g.tone.connect(g.comp);g.comp.connect(g.master);g.master.connect(c.destination);
  g.rev=c.createConvolver();g.rev.buffer=impulse(c,2.2,2.4);g.revIn=c.createGain();g.revIn.gain.value=.2;g.revIn.connect(g.rev);g.rev.connect(g.tone);
  g.dly=c.createDelay(1);g.dly.delayTime.value=.43;g.fb=c.createGain();g.fb.gain.value=.3;g.dlp=c.createBiquadFilter();g.dlp.type="lowpass";g.dlp.frequency.value=2300;
  g.dlyIn=c.createGain();g.dlyIn.gain.value=.35;g.dlyIn.connect(g.dly);g.dly.connect(g.dlp);g.dlp.connect(g.fb);g.fb.connect(g.dly);g.dlp.connect(g.tone);
  g.noise=noiseBuf(c);
  return g;
}
function env(g,t,peak,att,dec,rel){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(peak,.0002),t+att);g.gain.exponentialRampToValueAtTime(.0001,t+att+dec+(rel||0))}
function rhodes(G,f,t,d,v,send){
  var c=G.c,o1=c.createOscillator(),o2=c.createOscillator(),o3=c.createOscillator(),a=c.createGain(),b=c.createGain(),e=c.createGain(),m=c.createGain();
  o1.type="sine";o2.type="triangle";o3.type="sine";o1.frequency.value=f;o2.frequency.value=f*2.004;o3.frequency.value=f*6.9;
  o1.detune.value=(Math.random()-.5)*14;o2.detune.value=(Math.random()-.5)*14;a.gain.value=.2;b.gain.value=.12;
  env(m,t,v,.01,d,.15);
  e.gain.setValueAtTime(.0001,t);e.gain.exponentialRampToValueAtTime(.08,t+.004);e.gain.exponentialRampToValueAtTime(.0001,t+.09);
  o1.connect(m);o2.connect(a);a.connect(m);o3.connect(b);b.connect(e);e.connect(m);
  m.connect(G.bus);if(send){var s=c.createGain();s.gain.value=send;m.connect(s);s.connect(G.revIn);s.connect(G.dlyIn)}
  var end=t+d+.3;o1.start(t);o2.start(t);o3.start(t);o1.stop(end);o2.stop(end);o3.stop(end);
}
function bass(G,f,t,d,v){
  var c=G.c,o=c.createOscillator(),o2=c.createOscillator(),m=c.createGain(),h=c.createGain();
  o.type="sine";o2.type="triangle";o.frequency.value=f;o2.frequency.value=f;h.gain.value=.25;
  env(m,t,v,.015,d,.08);o.connect(m);o2.connect(h);h.connect(m);m.connect(G.bus);
  var end=t+d+.2;o.start(t);o2.start(t);o.stop(end);o2.stop(end);
}
function kick(G,t,v){var c=G.c,o=c.createOscillator(),m=c.createGain();o.type="sine";o.frequency.setValueAtTime(135,t);o.frequency.exponentialRampToValueAtTime(44,t+.14);env(m,t,v,.003,.24,0);o.connect(m);m.connect(G.bus);o.start(t);o.stop(t+.4)}
function snare(G,t,v){
  var c=G.c,s=c.createBufferSource(),f=c.createBiquadFilter(),m=c.createGain(),o=c.createOscillator(),mo=c.createGain();
  s.buffer=G.noise;f.type="bandpass";f.frequency.value=1700;f.Q.value=.7;env(m,t,v,.002,.16,0);
  s.connect(f);f.connect(m);m.connect(G.bus);s.start(t,Math.random()*.5);s.stop(t+.3);
  o.type="triangle";o.frequency.value=185;env(mo,t,v*.5,.002,.07,0);o.connect(mo);mo.connect(G.bus);o.start(t);o.stop(t+.2);
}
function hat(G,t,v){var c=G.c,s=c.createBufferSource(),f=c.createBiquadFilter(),m=c.createGain();s.buffer=G.noise;f.type="highpass";f.frequency.value=7200;env(m,t,v,.001,.04,0);s.connect(f);f.connect(m);m.connect(G.bus);s.start(t,Math.random()*.5);s.stop(t+.12)}
function pad(G,f,t,d,v){
  var c=G.c,o=c.createOscillator(),o2=c.createOscillator(),m=c.createGain(),lp=c.createBiquadFilter();
  o.type="triangle";o2.type="sine";o.frequency.value=f;o2.frequency.value=f*1.004;lp.type="lowpass";lp.frequency.value=1100;
  m.gain.setValueAtTime(.0001,t);m.gain.exponentialRampToValueAtTime(v,t+.35);m.gain.setValueAtTime(v,t+d*.7);m.gain.exponentialRampToValueAtTime(.0001,t+d+.3);
  o.connect(lp);o2.connect(lp);lp.connect(m);m.connect(G.bus);var s=c.createGain();s.gain.value=.4;m.connect(s);s.connect(G.revIn);
  o.start(t);o2.start(t);o.stop(t+d+.5);o2.stop(t+d+.5);
}
function bell(G,f,t,d,v){
  var c=G.c,o=c.createOscillator(),o2=c.createOscillator(),m=c.createGain(),h=c.createGain();
  o.type="sine";o2.type="sine";o.frequency.value=f;o2.frequency.value=f*2.01;h.gain.value=.15;
  env(m,t,v,.008,d,.1);o.connect(m);o2.connect(h);h.connect(m);m.connect(G.bus);
  var s=c.createGain();s.gain.value=.55;m.connect(s);s.connect(G.revIn);s.connect(G.dlyIn);
  o.start(t);o2.start(t);o.stop(t+d+.3);o2.stop(t+d+.3);
}
function fit(n){while(n>76)n-=12;while(n<57)n+=12;return n}
function bar(G,T,idx,t0){
  var B=60/T.bpm,E=B/2,sw=T.swing*E,R=rng(hsh(T.fa)+idx*977),ch=T.chords[idx%T.chords.length],next=T.chords[(idx+1)%T.chords.length];
  var root=48+T.key+ch[0],iv=IV[ch[1]],nroot=48+T.key+next[0];
  var eighth=function(k){return t0+k*E+((k%2)?sw:0)};
  iv.slice(1).forEach(function(i){pad(G,NOTE(fit(root+i)),t0,B*4.2,.018)});
  var voic=iv.slice(1).map(function(i){return fit(root+12+i)});
  voic.forEach(function(n,k){rhodes(G,NOTE(n),t0+k*.012,B*3.6,.085+.012*(k%2),.18)});
  if(R()<.65)voic.slice(0,3).forEach(function(n,k){rhodes(G,NOTE(n),eighth(5)+k*.01,B*.8,.05,.15)});
  bass(G,NOTE(root-12),t0,B*1.4,.32);
  if(R()<.7)bass(G,NOTE(root-12+(R()<.5?7:12)),t0+2*B,B*.9,.24);
  if(R()<.35)bass(G,NOTE(nroot-12+(R()<.5?1:-1)),eighth(7),E*.9,.2);
  kick(G,t0,.6);kick(G,eighth(5),R()<.7?.42:.0);
  snare(G,t0+B,.13);snare(G,t0+3*B,.16);
  for(var k=0;k<8;k++){if(R()<.88)hat(G,eighth(k),(k%2?.03:.045)*(.7+R()*.6))}
  var n=R()<.35?1:2+Math.floor(R()*2),used={};
  for(var m=0;m<n;m++){var pos=Math.floor(R()*8);if(used[pos])continue;used[pos]=1;var sc=T.scale[Math.floor(R()*T.scale.length)],note=fit(root+24+sc);bell(G,NOTE(note),eighth(pos),B*(.7+R()*1.1),.07*T.mel*(.7+R()*.6))}
}
function barDur(T){return 4*60/T.bpm}
function Player(){
  var c=null,G=null,timer=null,next=0,idx=0,T=null,vol=.55,state="stopped",cbs=[];
  function emit(){cbs.forEach(function(f){try{f(state)}catch(e){}})}
  function tick(){if(!c||state!=="playing")return;while(next<c.currentTime+1.6){bar(G,T,idx,next);next+=barDur(T);idx++}}
  function teardown(){clearInterval(timer);timer=null;if(c){try{c.close()}catch(e){}c=null;G=null}}
  return {
    tracks:TRACKS,state:function(){return state},onstate:function(f){cbs.push(f)},
    start:async function(id){
      teardown();T=TRACKS[id]||TRACKS.midnight;
      var AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw new Error("no audio");
      c=new AC();G=graph(c,0.0001);G.master.gain.setTargetAtTime(vol,c.currentTime,.4);
      var cr=c.createBufferSource(),cg=c.createGain(),hp=c.createBiquadFilter();cr.buffer=crackleBuf(c);cr.loop=true;hp.type="highpass";hp.frequency.value=900;cg.gain.value=T.crackle;cr.connect(hp);hp.connect(cg);cg.connect(G.master);cr.start();
      idx=0;next=c.currentTime+.12;state="playing";await c.resume();timer=setInterval(tick,300);tick();emit();
    },
    pause:async function(){if(c&&state==="playing"){state="paused";clearInterval(timer);await c.suspend();emit()}},
    resume:async function(){if(c&&state==="paused"){state="playing";await c.resume();next=Math.max(next,c.currentTime+.05);timer=setInterval(tick,300);tick();emit()}},
    stop:function(){state="stopped";teardown();emit()},
    volume:function(v){vol=Math.max(0,Math.min(1,v));if(G)G.master.gain.setTargetAtTime(vol,c.currentTime,.08)}
  };
}
async function render(id,sec,sr){
  sr=sr||22050;var T=TRACKS[id],oc=new OfflineAudioContext(2,Math.floor(sec*sr),sr),G=graph(oc,.55),t=.05,i=0;
  var cr=oc.createBufferSource(),cg=oc.createGain(),hp=oc.createBiquadFilter();cr.buffer=crackleBuf(oc);cr.loop=true;hp.type="highpass";hp.frequency.value=900;cg.gain.value=T.crackle;cr.connect(hp);hp.connect(cg);cg.connect(G.master);cr.start();
  while(t<sec){bar(G,T,i,t);t+=barDur(T);i++}
  return oc.startRendering();
}
window.argaLofi={tracks:TRACKS,Player:Player,render:render};
})();
