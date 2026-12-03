import { InvitationConfig, IssuedTicket } from '../types/invitation';

type Point = [number, number];

function tracePolygon(ctx: CanvasRenderingContext2D, points: Point[]): void {
  if (points.length === 0) return;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i][0], points[i][1]);
  }
  ctx.closePath();
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      if (ctx.measureText(word).width > maxWidth) {
        let charBuf = '';
        for (const ch of word) {
          if (ctx.measureText(charBuf + ch).width > maxWidth) {
            lines.push(charBuf);
            charBuf = ch;
          } else {
            charBuf += ch;
          }
        }
        current = charBuf;
      } else {
        current = word;
      }
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawToken1808(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  topY: number,
  targetWidth: number
): void {
  const scale = targetWidth / 380;
  const startX = centerX - (380 * scale) / 2;

  ctx.save();
  ctx.translate(startX, topY);
  ctx.scale(scale, scale);

  // Subtle ambient glow behind token
  const glow = ctx.createRadialGradient(190, 82, 10, 190, 82, 195);
  glow.addColorStop(0, 'rgba(243, 229, 171, 0.24)');
  glow.addColorStop(0.55, 'rgba(212, 175, 55, 0.08)');
  glow.addColorStop(1, 'rgba(212, 175, 55, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(-20, -20, 420, 204);

  const goldBevel = ctx.createLinearGradient(0, 0, 380, 164);
  goldBevel.addColorStop(0, '#FFF5CC');
  goldBevel.addColorStop(0.28, '#E6C253');
  goldBevel.addColorStop(0.55, '#B8891E');
  goldBevel.addColorStop(0.82, '#F3DC86');
  goldBevel.addColorStop(1, '#7A570C');

  const obsidianCore = ctx.createLinearGradient(0, 16, 0, 136);
  obsidianCore.addColorStop(0, '#26252D');
  obsidianCore.addColorStop(0.5, '#121216');
  obsidianCore.addColorStop(1, '#08080A');

  const bridgePlate = ctx.createLinearGradient(8, 0, 372, 0);
  bridgePlate.addColorStop(0, '#16161C');
  bridgePlate.addColorStop(0.5, '#212029');
  bridgePlate.addColorStop(1, '#16161C');

  // Bridge bar
  tracePolygon(ctx, [
    [16, 66],
    [364, 66],
    [372, 74],
    [372, 96],
    [364, 104],
    [16, 104],
    [8, 96],
    [8, 74],
  ]);
  ctx.fillStyle = bridgePlate;
  ctx.fill();
  ctx.lineWidth = 1.8;
  ctx.strokeStyle = goldBevel;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(212, 175, 55, 0.3)';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(16, 71);
  ctx.lineTo(364, 71);
  ctx.moveTo(16, 99);
  ctx.lineTo(364, 99);
  ctx.stroke();

  // Rivets
  ctx.fillStyle = goldBevel;
  for (const rx of [17, 363]) {
    ctx.beginPath();
    ctx.arc(rx, 85, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Digit 1
  tracePolygon(ctx, [
    [46, 16],
    [68, 16],
    [68, 120],
    [78, 120],
    [78, 136],
    [30, 136],
    [30, 120],
    [42, 120],
    [42, 40],
    [28, 48],
    [28, 30],
  ]);
  ctx.fillStyle = goldBevel;
  ctx.fill();
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = '#FFF3C4';
  ctx.stroke();

  tracePolygon(ctx, [
    [51, 23],
    [61, 23],
    [61, 126],
    [72, 126],
    [72, 130],
    [36, 130],
    [36, 126],
    [48, 126],
    [48, 33],
    [34, 41],
    [34, 34],
  ]);
  ctx.fillStyle = obsidianCore;
  ctx.fill();
  ctx.lineWidth = 0.8;
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.7)';
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(54.5, 28);
  ctx.lineTo(54.5, 122);
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
  ctx.stroke();

  // Helper to draw Digit 8 at x offset
  const drawDigit8 = (dx: number) => {
    const shift = (pts: Point[]): Point[] => pts.map(([x, y]) => [x + dx, y]);
    tracePolygon(
      ctx,
      shift([
        [106, 16],
        [154, 16],
        [168, 30],
        [168, 66],
        [156, 76],
        [168, 86],
        [168, 122],
        [154, 136],
        [106, 136],
        [92, 122],
        [92, 86],
        [104, 76],
        [92, 66],
        [92, 30],
      ])
    );
    ctx.fillStyle = goldBevel;
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = '#FFF3C4';
    ctx.stroke();

    tracePolygon(
      ctx,
      shift([
        [109, 22],
        [151, 22],
        [161, 32],
        [161, 63],
        [148, 74],
        [148, 78],
        [161, 89],
        [161, 120],
        [151, 130],
        [109, 130],
        [99, 120],
        [99, 89],
        [112, 78],
        [112, 74],
        [99, 63],
        [99, 32],
      ])
    );
    ctx.fillStyle = obsidianCore;
    ctx.fill();
    ctx.lineWidth = 0.9;
    ctx.strokeStyle = 'rgba(212, 175, 55, 0.75)';
    ctx.stroke();

    for (const hole of [
      shift([
        [117, 36],
        [143, 36],
        [148, 41],
        [148, 59],
        [143, 64],
        [117, 64],
        [112, 59],
        [112, 41],
      ]),
      shift([
        [117, 88],
        [143, 88],
        [148, 93],
        [148, 111],
        [143, 116],
        [117, 116],
        [112, 111],
        [112, 93],
      ]),
    ]) {
      tracePolygon(ctx, hole);
      ctx.fillStyle = '#09090C';
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = goldBevel;
      ctx.stroke();
    }

    tracePolygon(
      ctx,
      shift([
        [130, 70],
        [137, 76],
        [130, 82],
        [123, 76],
      ])
    );
    ctx.fillStyle = goldBevel;
    ctx.fill();
  };

  drawDigit8(0);

  // Digit 0
  tracePolygon(ctx, [
    [204, 16],
    [252, 16],
    [266, 30],
    [266, 122],
    [252, 136],
    [204, 136],
    [190, 122],
    [190, 30],
  ]);
  ctx.fillStyle = goldBevel;
  ctx.fill();
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = '#FFF3C4';
  ctx.stroke();

  tracePolygon(ctx, [
    [207, 22],
    [249, 22],
    [259, 32],
    [259, 120],
    [249, 130],
    [207, 130],
    [197, 120],
    [197, 32],
  ]);
  ctx.fillStyle = obsidianCore;
  ctx.fill();
  ctx.lineWidth = 0.9;
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.75)';
  ctx.stroke();

  tracePolygon(ctx, [
    [216, 38],
    [240, 38],
    [245, 43],
    [245, 109],
    [240, 114],
    [216, 114],
    [211, 109],
    [211, 43],
  ]);
  ctx.fillStyle = '#09090C';
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = goldBevel;
  ctx.stroke();

  tracePolygon(ctx, [
    [228, 58],
    [236, 76],
    [228, 94],
    [220, 76],
  ]);
  ctx.lineWidth = 1.1;
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.65)';
  ctx.stroke();

  ctx.fillStyle = '#F3E5AB';
  ctx.beginPath();
  ctx.arc(228, 76, 2.2, 0, Math.PI * 2);
  ctx.fill();

  drawDigit8(196);

  // Lower plaque
  tracePolygon(ctx, [
    [98, 142],
    [282, 142],
    [290, 150],
    [282, 158],
    [98, 158],
    [90, 150],
  ]);
  ctx.fillStyle = '#111116';
  ctx.fill();
  ctx.lineWidth = 1.1;
  ctx.strokeStyle = goldBevel;
  ctx.stroke();

  ctx.fillStyle = '#F3E5AB';
  ctx.font = '700 8.5px "Cinzel", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('NEW START  ·  2027.01.01', 190, 150.5);

  ctx.restore();
}

export async function exportInvitationImage(
  config: InvitationConfig,
  ticket: IssuedTicket
): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const width = 960;
  const height = 1320;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas 2D context unavailable');
  }

  // Background matching #090a0f + subtle vignette
  ctx.fillStyle = '#090a0f';
  ctx.fillRect(0, 0, width, height);

  const bgGlow = ctx.createRadialGradient(width / 2, height * 0.45, 40, width / 2, height * 0.45, 760);
  bgGlow.addColorStop(0, 'rgba(24, 28, 42, 0.52)');
  bgGlow.addColorStop(0.55, 'rgba(13, 15, 24, 0.25)');
  bgGlow.addColorStop(1, 'rgba(4, 5, 8, 0.85)');
  ctx.fillStyle = bgGlow;
  ctx.fillRect(0, 0, width, height);

  // Faint sacred geometry circles in export background
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.strokeStyle = 'rgba(176, 188, 208, 0.08)';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([12, 14]);
  ctx.beginPath();
  ctx.arc(0, 0, 420, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(212, 175, 55, 0.14)';
  ctx.setLineDash([8, 10]);
  ctx.beginPath();
  ctx.arc(0, 0, 320, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Main Invitation Card
  const cardX = 80;
  const cardY = 84;
  const cardW = 800;
  const cardH = 1152;

  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
  ctx.shadowBlur = 64;
  ctx.shadowOffsetY = 28;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 32);
  ctx.fillStyle = '#131318';
  ctx.fill();
  ctx.restore();

  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 32);
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.34)';
  ctx.stroke();

  // Top gold accent hairline
  const topLineGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY);
  topLineGrad.addColorStop(0, 'rgba(212, 175, 55, 0)');
  topLineGrad.addColorStop(0.5, '#D4AF37');
  topLineGrad.addColorStop(1, 'rgba(212, 175, 55, 0)');
  ctx.fillStyle = topLineGrad;
  ctx.fillRect(cardX + 36, cardY, cardW - 72, 4);

  // Kicker
  ctx.fillStyle = '#D4AF37';
  ctx.font = '700 20px "Cinzel", serif';
  ctx.textAlign = 'center';
  ctx.fillText('A C C E S S   G R A N T E D', width / 2, cardY + 76);

  // Title
  ctx.fillStyle = '#F3F2EE';
  ctx.font = '700 44px "Cinzel", "Noto Sans KR", sans-serif';
  ctx.fillText('입장 자격 증명 완료', width / 2, cardY + 142);

  // Celebratory invitation message banner
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.24)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 64, cardY + 186);
  ctx.lineTo(cardX + cardW - 64, cardY + 186);
  ctx.stroke();

  ctx.fillStyle = '#F3E5AB';
  ctx.font = '600 26px "Manrope", "Noto Sans KR", sans-serif';
  const revealLines = wrapLines(ctx, config.revealMessage, cardW - 140);
  let yCursor = cardY + 232;
  for (const line of revealLines) {
    ctx.fillText(line, width / 2, yCursor);
    yCursor += 38;
  }

  const bannerBottom = Math.max(cardY + 266, yCursor - 10);
  ctx.beginPath();
  ctx.moveTo(cardX + 64, bannerBottom);
  ctx.lineTo(cardX + cardW - 64, bannerBottom);
  ctx.stroke();

  // 1808 Token centerpiece
  const tokenTop = bannerBottom + 44;
  drawToken1808(ctx, width / 2, tokenTop, 620);

  const tokenCaptionY = tokenTop + (164 * 620) / 380 + 36;
  ctx.fillStyle = '#9C9CA6';
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.fillText(`TOKEN 1808  ·  ${ticket.serialCode}`, width / 2, tokenCaptionY);

  // Metadata rows
  let rowY = tokenCaptionY + 56;
  const rows: Array<{ label: string; value: string; gold?: boolean }> = [
    { label: 'PLAYER', value: ticket.playerName },
    { label: 'SERIAL NO.', value: ticket.serialCode, gold: true },
    { label: 'DATE', value: config.eventDate },
    { label: 'LOCATION', value: config.eventLocation },
  ];

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cardX + 64, rowY);
  ctx.lineTo(cardX + cardW - 64, rowY);
  ctx.stroke();

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const textY = rowY + 46;

    ctx.textAlign = 'left';
    ctx.fillStyle = '#9C9CA6';
    ctx.font = '500 22px "Manrope", "Noto Sans KR", sans-serif';
    ctx.fillText(row.label, cardX + 68, textY);

    ctx.textAlign = 'right';
    ctx.fillStyle = row.gold ? '#F3E5AB' : '#F3F2EE';
    ctx.font = row.gold
      ? '600 23px "JetBrains Mono", monospace'
      : '600 23px "Manrope", "Noto Sans KR", sans-serif';
    ctx.fillText(row.value, cardX + cardW - 68, textY);

    rowY += 74;
    if (i < rows.length - 1) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.beginPath();
      ctx.moveTo(cardX + 64, rowY);
      ctx.lineTo(cardX + cardW - 64, rowY);
      ctx.stroke();
    }
  }

  // Host Note
  ctx.textAlign = 'center';
  ctx.fillStyle = '#9C9CA6';
  ctx.font = '400 19px "Manrope", "Noto Sans KR", sans-serif';
  const noteLines = wrapLines(ctx, config.hostNote, cardW - 140);
  let noteY = Math.min(cardY + cardH - 52, rowY + 48);
  for (const line of noteLines) {
    ctx.fillText(line, width / 2, noteY);
    noteY += 28;
  }

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((result) => resolve(result), 'image/png')
  );

  if (!blob) {
    throw new Error('Failed to generate PNG image');
  }

  const safeName = ticket.playerName.replace(/[^a-zA-Z0-9가-힣_-]/g, '_');
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `GameRoom1808_${safeName}_${ticket.serialCode}.png`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
