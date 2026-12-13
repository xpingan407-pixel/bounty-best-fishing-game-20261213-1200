function hud(ctx, S) {
  ctx.fillStyle = "rgba(4,20,27,0.55)";
  ctx.fillRect(0, 0, 960, 104);
  ctx.font = "18px monospace";
  ctx.textAlign = "left";
  ctx.fillStyle = "gold";
  ctx.fillText("LOW TIDE", 24, 34);

  const seconds = Math.max(0, Math.floor(S.timeLeft));
  const time = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  ctx.textAlign = "right";
  ctx.fillText(time, 936, 34);

  ctx.textAlign = "left";
  ctx.fillText(`CREEL ${S.creel.length}`, 24, 60);
  ctx.fillText(`SCORE ${S.score}`, 140, 60);
  ctx.fillText(`DAY ${S.day}`, 24, 84);

  if (S.flash) {
    ctx.textAlign = "center";
    ctx.fillText(S.flash, 480, 500);
  }
}
