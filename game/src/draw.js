function draw(ctx,S){
  const w=960,h=600;

  const ocean=ctx.createLinearGradient(0,0,0,h);
  ocean.addColorStop(0,"#74c9db");
  ocean.addColorStop(0.48,"#247f9e");
  ocean.addColorStop(1,"#0b405f");
  ctx.fillStyle=ocean;
  ctx.fillRect(0,0,w,h);

  ctx.save();
  ctx.lineWidth=2;
  for(let i=0;i<6;i++){
    const y=105+i*77;
    ctx.beginPath();
    for(let x=0;x<=w;x+=8){
      const yy=y+Math.sin(x*0.018+i*1.3)*4+Math.sin(x*0.041+i)*1.5;
      if(x===0)ctx.moveTo(x,yy);else ctx.lineTo(x,yy);
    }
    ctx.strokeStyle=`rgba(204,244,246,${0.22-i*0.018})`;
    ctx.stroke();
  }
  ctx.restore();

  // Wooden pier along the left edge
  ctx.fillStyle="#69452d";
  ctx.fillRect(0,0,112,600);
  ctx.fillStyle="#9b7049";
  ctx.fillRect(0,0,96,600);
  ctx.fillStyle="#bd9060";
  for(let y=0;y<600;y+=48){
    ctx.fillRect(0,y,96,3);
    ctx.fillStyle="rgba(52,35,24,.32)";
    ctx.fillRect(0,y+4,96,2);
    ctx.fillStyle="#bd9060";
  }
  ctx.fillStyle="#765136";
  ctx.fillRect(90,0,22,600);
  ctx.fillStyle="rgba(255,224,174,.2)";
  ctx.fillRect(94,0,3,600);

  // Fishing rod and line
  ctx.save();
  ctx.lineCap="round";
  ctx.beginPath();
  ctx.moveTo(67,382);
  ctx.quadraticCurveTo(174,336,300,300);
  ctx.strokeStyle="#442b20";
  ctx.lineWidth=8;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(67,382);
  ctx.quadraticCurveTo(174,336,300,300);
  ctx.strokeStyle="#b88653";
  ctx.lineWidth=3;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(300,300);
  ctx.lineTo(620,380);
  ctx.strokeStyle="rgba(238,250,243,.9)";
  ctx.lineWidth=1.5;
  ctx.stroke();
  ctx.restore();

  // Bobber and water ripples
  ctx.save();
  ctx.strokeStyle="rgba(217,247,245,.62)";
  ctx.lineWidth=2;
  ctx.beginPath();
  ctx.ellipse(620,383,31,6,0,0,Math.PI*2);
  ctx.ellipse(620,383,48,9,0,0,Math.PI*2);
  ctx.stroke();
  ctx.fillStyle="#f5f0d7";
  ctx.beginPath();
  ctx.ellipse(620,378,5,13,0,0,Math.PI*2);
  ctx.fill();
  ctx.fillStyle="#e64b3e";
  ctx.beginPath();
  ctx.ellipse(620,372,5,7,0,Math.PI,Math.PI*2);
  ctx.fill();
  ctx.restore();

  if(S.mode==="reel"){
    ctx.save();
    ctx.fillStyle="#173d43";
    ctx.beginPath();
    ctx.ellipse(620,404,17,7,0,0,Math.PI*2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(603,404);
    ctx.lineTo(592,397);
    ctx.lineTo(592,411);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle="#fff";
    ctx.beginPath();
    ctx.arc(629,402,1.5,0,Math.PI*2);
    ctx.fill();
    ctx.strokeStyle="#d9f7f5";
    ctx.lineWidth=2;
    ctx.lineCap="round";
    ctx.beginPath();
    ctx.moveTo(610,389);
    ctx.lineTo(606,385);
    ctx.moveTo(620,388);
    ctx.lineTo(620,383);
    ctx.stroke();
    ctx.restore();
  }

  hud(ctx,S);
  bars(ctx,S);
  panel(ctx,S);
}