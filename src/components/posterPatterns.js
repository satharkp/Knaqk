export const styles = ['Orbit', 'Fold', 'Pulse', 'Tide', 'Bloom', 'Dusk', 'Dots', 'Warp'];

// All patterns share the same centred coordinate system for prints and thumbnails.
export function drawPattern(ctx, style, t, palette) {
  ctx.strokeStyle = palette.line;
  ctx.lineWidth = 3;
  if (style === 'Orbit') {
    for (let i = 0; i < 56; i++) {
      ctx.rotate((0.35 + t * 1.8) * Math.PI / 56);
      ctx.beginPath();
      ctx.ellipse(88, 0, 367, 75 + 112 * t, 0, 0, 2 * Math.PI);
      ctx.stroke();
    }
  } else if (style === 'Fold') {
    for (let i = 0; i < 38; i++) {
      ctx.rotate((t - 0.3) * 0.22);
      ctx.scale(0.953, 0.953);
      ctx.lineWidth = 13;
      ctx.strokeRect(-325, -325, 650, 650);
    }
  } else if (style === 'Tide') {
    for (let ring = 1; ring <= 54; ring++) {
      const r = 8.1 * ring;
      ctx.beginPath();
      for (let j = 0; j <= 240; j++) {
        const theta = j * Math.PI / 120;
        const wave = Math.sin(5 * theta + ring * 0.16 + 5 * t) + Math.cos(3 * theta - ring * 0.08);
        const radius = r * (1 + wave * (0.035 + t * 0.08));
        ctx.lineTo(radius * Math.cos(theta), radius * Math.sin(theta) * 0.86);
      }
      ctx.closePath();
      ctx.strokeStyle = ring % 12 === 0 ? palette.accent : palette.line;
      ctx.lineWidth = 1.5 + 2.6 * (1 + Math.cos(ring * 0.4 + t * 5)) / 2;
      ctx.stroke();
    }
  } else if (style === 'Pulse') {
    for (let i = -34; i <= 34; i++) {
      ctx.beginPath();
      for (let x = -480; x <= 480; x += 4) {
        const y = i * 7 + Math.cos(x * 0.012 + i * 0.14) * (90 + 240 * t) * Math.exp(-x*x/80000);
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = i % 6 ? palette.line : palette.accent;
      ctx.stroke();
    }
   } else if (style === 'Bloom') {
    const petals = 6 + Math.round(t * 8);
    for (let i = 0; i < 38; i++) {
      ctx.beginPath();
      const scale = 1 - i / 44;
      for (let j = 0; j <= 480; j++) {
        const theta = j * Math.PI / 240;
        const radius = scale * (337 + 95 * Math.cos(petals * theta - i * (.09 + t * .23)));
        ctx.lineTo(radius * Math.cos(theta), radius * Math.sin(theta));
      }
      ctx.closePath();
      ctx.strokeStyle = i % 9 === 0 ? palette.accent : palette.line;
      ctx.stroke();
    }
  } else if (style === 'Dusk') {
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, 430, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = palette.line;
    const horizon = 120 - 230 * t;
    ctx.fillRect(-430, -430, 860, horizon + 430);
    for (let y = horizon + 18; y < 430; y += 22) {
      ctx.beginPath();
      for (let x = -435; x <= 435; x += 3) {
        const wave = Math.sin(x / 65 + y / 58) * Math.cos(x / 132 - y / 61);
        ctx.lineTo(x, y + wave * (y - horizon) * .16);
      }
      ctx.lineWidth = 6 + 10 * (430 - y) / (430 - horizon);
      ctx.strokeStyle = y > 260 ? palette.accent : palette.line;
      ctx.stroke();
    }
    ctx.restore();
  } else if (style === 'Dots') {
    const count = 480;
    for (let i = 0; i < count; i++) {
      const radius = Math.sqrt(i / count) * 420;
      const angle = i * 2.39996323 + t * 5 * Math.sin(radius / 80);
      ctx.beginPath();
      ctx.arc(radius * Math.cos(angle), radius * Math.sin(angle), 4 + radius / 48, 0, 2 * Math.PI);
      ctx.fillStyle = i % 13 === 0 ? palette.accent : palette.line;
      ctx.fill();
    }
  } else if (style === 'Warp') {
    // Sample adjacent tiles on the same curved grid so their edges meet.
    const point = (x, y) => {
      const bend = (1 - Math.pow(x / 400, 2)) * (1 - Math.pow(y / 400, 2));
      ctx.lineTo(x + bend * (40 + t * 100) * Math.sin(y / 104),
                 y - bend * (40 + t * 100) * Math.sin(x / 104));
    };
    for (let row = 0; row < 16; row++) {
      for (let col = row % 2; col < 16; col += 2) {
        const x = col * 50 - 400;
        const y = row * 50 - 400;
        ctx.beginPath();
        for (let d = 0; d < 50; d += 5) point(x + d, y);
        for (let d = 0; d < 50; d += 5) point(x + 50, y + d);
        for (let d = 0; d < 50; d += 5) point(x + 50 - d, y + 50);
        for (let d = 0; d < 50; d += 5) point(x, y + 50 - d);
        ctx.fillStyle = row === col ? palette.accent : palette.line;
        ctx.fill();
      }
    }
  }
}
