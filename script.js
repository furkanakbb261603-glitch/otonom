(function(){
  var c=document.getElementById('sim'),ctx=c.getContext('2d'),W,H,obs=[],r={x:0,y:0,a:0},goal={x:0,y:0},side=1;
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function col(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim()}
  function size(){var d=window.devicePixelRatio||1;W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;ctx.setTransform(d,0,0,d,0,0)}
  function seed(){
    obs=[{x:W*.38,y:H*.42,r:26},{x:W*.55,y:H*.68,r:30},{x:W*.7,y:H*.32,r:24}];
    r.x=W*.08;r.y=H*.5;r.a=0;side=1;goal.x=W*.92;goal.y=H*.5;
  }
  function hit(x,y){for(var i=0;i<obs.length;i++){var o=obs[i];if(Math.hypot(x-o.x,y-o.y)<o.r)return true}return false}
  function ray(a){for(var d=10;d<150;d+=5){if(hit(r.x+Math.cos(a)*d,r.y+Math.sin(a)*d))return d}return 150}
  function step(){
    var gx=goal.x-r.x,gy=goal.y-r.y,gd=Math.hypot(gx,gy)||1,vx=gx/gd,vy=gy/gd;
    obs.forEach(function(o){
      var dx=r.x-o.x,dy=r.y-o.y,d=Math.hypot(dx,dy),R=o.r+55;
      if(d<R){var k=(R-d)/R*2.4;vx+=dx/d*k;vy+=dy/d*k;vx+=-dy/d*k*.6;vy+=dx/d*k*.6}
    });
    var t=Math.atan2(vy,vx),da=Math.atan2(Math.sin(t-r.a),Math.cos(t-r.a));
    r.a+=da*.1;r.x+=Math.cos(r.a)*1.7;r.y+=Math.sin(r.a)*1.7;
    r.x=Math.max(8,Math.min(W-8,r.x));r.y=Math.max(8,Math.min(H-8,r.y));
    if(gd<14){side=-side;goal.x=side>0?W*.92:W*.08;goal.y=H*(.3+Math.random()*.4)}
  }
  function draw(){
    ctx.clearRect(0,0,W,H);
    ctx.strokeStyle=col('--line');ctx.lineWidth=1;
    for(var x=0;x<W;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke()}
    for(var y=0;y<H;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke()}
    var acc=col('--accent'),warn=col('--warn');
    ctx.strokeStyle=acc;ctx.lineWidth=2;ctx.beginPath();ctx.arc(goal.x,goal.y,10,0,7);ctx.stroke();
    ctx.beginPath();ctx.arc(goal.x,goal.y,3,0,7);ctx.fillStyle=acc;ctx.fill();
    obs.forEach(function(o){ctx.beginPath();ctx.arc(o.x,o.y,o.r,0,7);ctx.fillStyle=warn;ctx.fill()});
    ctx.lineWidth=1;ctx.strokeStyle=acc;ctx.globalAlpha=.45;
    for(var i=-4;i<=4;i++){var a=r.a+i*.2,d=ray(a);ctx.beginPath();ctx.moveTo(r.x,r.y);ctx.lineTo(r.x+Math.cos(a)*d,r.y+Math.sin(a)*d);ctx.stroke()}
    ctx.globalAlpha=1;
    ctx.save();ctx.translate(r.x,r.y);ctx.rotate(r.a);ctx.fillStyle=col('--ink');
    ctx.beginPath();ctx.moveTo(13,0);ctx.lineTo(-9,-8);ctx.lineTo(-9,8);ctx.closePath();ctx.fill();ctx.restore();
  }
  function loop(){step();draw();requestAnimationFrame(loop)}
  c.addEventListener('pointerdown',function(e){
    var b=c.getBoundingClientRect();
    if(obs.length>=10)obs.shift();
    obs.push({x:e.clientX-b.left,y:e.clientY-b.top,r:18+Math.random()*14});
    if(reduce)draw();
  });
  document.getElementById('reset').addEventListener('click',function(){obs=[];if(reduce)draw()});
  window.addEventListener('resize',function(){size();seed();if(reduce)draw()});
  size();seed();
  if(reduce){for(var i=0;i<60;i++)step();draw()}else{loop()}
})();
