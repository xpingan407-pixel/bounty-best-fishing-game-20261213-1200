const c=document.getElementById('c'), ctx=c.getContext('2d'), S={mode:'title',timeLeft:150,power:0,tension:0,progress:0,creel:[],score:0,flash:'',day:1,held:false,wait:0,biteAt:0};

const params=new URLSearchParams(location.search);
let rand;
if(params.has('seed')){
  let seed=Number(params.get('seed'))>>>0;
  rand=mulberry32(seed);
}else rand=Math.random;

function mulberry32(a){
  return function(){
    let t=a+=0x6D2B79F5;
    t=Math.imul(t^t>>>15,t|1);
    t^=t+Math.imul(t^t>>>7,t|61);
    return ((t^t>>>14)>>>0)/4294967296;
  };
}

function startCast(){
  S.mode='cast';
  S.wait=0;
  S.progress=0;
  S.tension=0;
}

function action(){
  if(S.mode==='title') startCast();
  else if(S.mode==='cast'){
    S.mode='wait';
    S.wait=0;
    S.biteAt=1.5+rand()*1.5;
  }else if(S.mode==='bite'){
    S.mode='reel';
    S.progress=0;
    S.tension=10;
  }else if(S.mode==='log'){
    S.day++;
    S.timeLeft=150;
    S.creel=[];
    S.score=0;
    startCast();
  }
}

c.addEventListener('mousedown',()=>{S.held=true;action();});
window.addEventListener('mouseup',()=>{S.held=false;});
window.addEventListener('keydown',e=>{
  if(e.code==='Space'){
    e.preventDefault();
    if(!e.repeat){S.held=true;action();}
  }
});
window.addEventListener('keyup',e=>{if(e.code==='Space')S.held=false;});

function update(dt){
  S.power=0.5+0.5*Math.sin(performance.now()/1000*3);
  if(S.mode==='wait'||S.mode==='bite'){
    S.wait+=dt;
    if(S.mode==='wait'&&S.wait>=S.biteAt)S.mode='bite';
  }else if(S.mode==='reel'){
    if(S.held){
      S.progress+=dt*55*(0.6+S.power*0.8);
      S.tension+=dt*42;
    }else S.tension-=dt*26;
    S.tension=Math.max(0,Math.min(100,S.tension));
    if(S.tension>=100){
      S.flash='SNAP';
      startCast();
    }else if(S.progress>=100){
      const f=pickFish(rand);
      S.creel.push(f);
      S.score+=f.pts;
      S.flash='CAUGHT';
      startCast();
    }
  }
  if(S.mode!=='title'&&S.mode!=='log'){
    S.timeLeft-=dt;
    if(S.timeLeft<=0){S.timeLeft=0;S.mode='log';S.held=false;}
  }
}

const shot=params.get('shot');
if(shot){
  S.mode=shot==='start'?'title':shot;
  S.creel=[{name:'Silver Minnow',kg:0.42,pts:1},{name:'Kelp Bass',kg:3.1,pts:3},{name:'Copper Mackerel',kg:2.6,pts:5}];
  S.score=6;
  S.timeLeft=62;
  S.progress=64;
  S.tension=55;
  draw(ctx,S);
}else{
  let last=performance.now();
  function loop(now){
    const dt=Math.min((now-last)/1000,0.05);
    last=now;
    update(dt);
    draw(ctx,S);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}
