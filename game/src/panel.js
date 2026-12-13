function panel(ctx, S) {
  const canvas = ctx.canvas;
  const w = canvas.width;
  const h = canvas.height;

  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  if (S.mode === "title") {
    ctx.fillStyle = "#f5e6bd";
    ctx.font = "bold 64px Georgia, serif";
    ctx.fillText("LOW TIDE", w / 2, h * 0.36);
    ctx.font = "24px Georgia, serif";
    ctx.fillText("cast  hook  reel", w / 2, h * 0.48);
    ctx.font = "18px Georgia, serif";
    ctx.fillText("click to set out", w / 2, h * 0.72);
  } else if (S.mode === "log") {
    const panelW = Math.min(520, w * 0.82);
    const panelH = Math.min(620, h * 0.86);
    const x = (w - panelW) / 2;
    const y = (h - panelH) / 2;

    ctx.fillStyle = "#e8d4a6";
    ctx.fillRect(x, y, panelW, panelH);
    ctx.strokeStyle = "#755b39";
    ctx.lineWidth = 3;
    ctx.strokeRect(x, y, panelW, panelH);

    ctx.fillStyle = "#392d20";
    ctx.font = "bold 30px Georgia, serif";
    ctx.fillText("TODAY'S LEDGER", w / 2, y + 48);

    ctx.textAlign = "left";
    ctx.font = "20px Georgia, serif";
    const catches = S.creel || [];
    const rowTop = y + 100;
    const rowGap = 32;
    catches.forEach((catchItem, i) => {
      const rowY = rowTop + i * rowGap;
      if (rowY > y + panelH - 110) return;
      const name = catchItem.name ?? "Catch";
      const kg = catchItem.kg ?? 0;
      const pts = catchItem.pts ?? 0;
      ctx.fillText(String(name), x + 32, rowY);
      ctx.textAlign = "right";
      ctx.fillText(`${kg} kg`, x + panelW - 110, rowY);
      ctx.fillText(`${pts} pts`, x + panelW - 28, rowY);
      ctx.textAlign = "left";
    });

    ctx.textAlign = "center";
    ctx.font = "bold 23px Georgia, serif";
    ctx.fillText(`TOTAL SCORE: ${S.score ?? 0}`, w / 2, y + panelH - 72);
    ctx.font = "17px Georgia, serif";
    ctx.fillText("click for the next tide", w / 2, y + panelH - 34);
  }

  ctx.restore();
}
