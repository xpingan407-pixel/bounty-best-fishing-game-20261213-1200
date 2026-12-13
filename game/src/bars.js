function bars(ctx, S) {
  if (S.mode === "cast") {
    ctx.fillStyle = "#222";
    ctx.fillRect(928, 150, 18, 220);
    ctx.fillStyle = "#aaa";
    ctx.fillRect(930, 152, 14, 216);
    ctx.fillStyle = "#fff";
    ctx.fillRect(930, 368 - 216 * S.power, 14, 216 * S.power);
    ctx.fillStyle = "#fff";
    ctx.fillText("CAST", 928, 140);
  } else if (S.mode === "reel") {
    ctx.fillStyle = "#fff";
    ctx.fillText("HOLD TO REEL", 240, 512);

    ctx.fillStyle = "#222";
    ctx.fillRect(240, 556, 480, 18);
    ctx.fillStyle = S.tension / 100 < 0.7 ? "#3fb36a" : "#c0453b";
    ctx.fillRect(240, 556, 480 * S.tension / 100, 18);

    ctx.fillStyle = "#222";
    ctx.fillRect(240, 528, 480, 14);
    ctx.fillStyle = "#fff";
    ctx.fillRect(240, 528, 480 * S.progress / 100, 14);
  } else if (S.mode === "bite") {
    ctx.fillStyle = "#ff0";
    ctx.textAlign = "center";
    ctx.fillText("BITE!", 480, 150);
    ctx.textAlign = "left";
  }
}
