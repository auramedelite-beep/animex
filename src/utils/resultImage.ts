import { RoundResolution } from '../types/game';

interface ResultImageOptions {
  lang: 'ar' | 'en';
  isWin: boolean;
  isDraw: boolean;
  playerScore: number;
  opponentScore: number;
  opponentName: string;
  history: RoundResolution[];
}

function roundedRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
): void {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
}

function fitText(
  context: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string {
  if (context.measureText(text).width <= maxWidth) return text;
  let shortened = text;
  while (shortened.length > 1 && context.measureText(`${shortened}…`).width > maxWidth) {
    shortened = shortened.slice(0, -1);
  }
  return `${shortened}…`;
}

export async function createResultImage(options: ResultImageOptions): Promise<Blob> {
  await document.fonts.ready;

  const width = 1080;
  const rowHeight = 96;
  const height = 760 + options.history.length * rowHeight;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext('2d');
  if (!context) throw new Error('Could not create the match result image.');

  const background = context.createLinearGradient(0, 0, width, height);
  background.addColorStop(0, '#0b111a');
  background.addColorStop(0.55, '#171426');
  background.addColorStop(1, '#101720');
  context.fillStyle = background;
  context.fillRect(0, 0, width, height);

  roundedRect(context, 28, 28, width - 56, height - 56, 38);
  context.strokeStyle = 'rgba(213, 176, 92, 0.65)';
  context.lineWidth = 3;
  context.stroke();

  context.direction = options.lang === 'ar' ? 'rtl' : 'ltr';
  context.textAlign = 'center';
  context.fillStyle = '#d5b05c';
  context.font = '900 40px Orbitron, Cairo, sans-serif';
  context.fillText('ANIME CLASH', width / 2, 112);

  context.fillStyle = '#94a3b8';
  context.font = '700 24px Cairo, sans-serif';
  context.fillText(
    options.lang === 'ar' ? 'نتيجة المواجهة' : 'MATCH RESULT',
    width / 2,
    158
  );

  context.fillStyle = options.isWin ? '#f5c15d' : options.isDraw ? '#7dd3fc' : '#fda4af';
  context.font = '900 64px Orbitron, Cairo, sans-serif';
  context.fillText(
    options.isWin
      ? options.lang === 'ar' ? 'انتصار' : 'VICTORY'
      : options.isDraw
      ? options.lang === 'ar' ? 'تعادل' : 'DRAW'
      : options.lang === 'ar' ? 'هزيمة' : 'DEFEAT',
    width / 2,
    248
  );

  roundedRect(context, 100, 292, width - 200, 190, 28);
  context.fillStyle = 'rgba(255,255,255,0.06)';
  context.fill();
  context.strokeStyle = 'rgba(255,255,255,0.12)';
  context.lineWidth = 2;
  context.stroke();

  context.fillStyle = '#cbd5e1';
  context.font = '700 25px Cairo, sans-serif';
  context.fillText(
    options.lang === 'ar' ? 'أنت' : 'YOU',
    width * 0.32,
    352
  );
  context.fillText(
    fitText(context, options.opponentName, 330),
    width * 0.68,
    352
  );

  context.fillStyle = '#67e8f9';
  context.font = '900 76px Orbitron, Cairo, sans-serif';
  context.fillText(String(options.playerScore), width * 0.32, 438);
  context.fillStyle = '#94a3b8';
  context.font = '700 42px Orbitron, Cairo, sans-serif';
  context.fillText('-', width / 2, 432);
  context.fillStyle = '#fb7185';
  context.font = '900 76px Orbitron, Cairo, sans-serif';
  context.fillText(String(options.opponentScore), width * 0.68, 438);

  context.textAlign = 'center';
  context.fillStyle = '#d5b05c';
  context.font = '800 26px Cairo, sans-serif';
  context.fillText(
    options.lang === 'ar' ? 'تفاصيل الجولات' : 'ROUND SCORES',
    width / 2,
    554
  );

  options.history.forEach((round, index) => {
    const y = 586 + index * rowHeight;
    roundedRect(context, 72, y, width - 144, 78, 18);
    context.fillStyle = index % 2 === 0 ? 'rgba(255,255,255,0.065)' : 'rgba(255,255,255,0.035)';
    context.fill();

    context.textAlign = 'left';
    context.fillStyle = '#cbd5e1';
    context.font = '700 22px Cairo, sans-serif';
    context.fillText(
      `${options.lang === 'ar' ? 'الجولة' : 'ROUND'} ${round.roundNumber}`,
      102,
      y + 48
    );

    context.textAlign = 'center';
    context.font = '800 26px Orbitron, Cairo, sans-serif';
    context.fillStyle = round.winner === 'player' ? '#67e8f9' : '#cbd5e1';
    context.fillText(String(round.playerBreakdown.powerRating), width * 0.46, y + 49);
    context.fillStyle = '#94a3b8';
    context.font = '700 22px Cairo, sans-serif';
    context.fillText('—', width / 2, y + 47);
    context.font = '800 26px Orbitron, Cairo, sans-serif';
    context.fillStyle = round.winner === 'opponent' ? '#fb7185' : '#cbd5e1';
    context.fillText(String(round.opponentBreakdown.powerRating), width * 0.54, y + 49);

    context.textAlign = 'right';
    context.fillStyle = round.winner === 'draw' ? '#f5c15d' : '#94a3b8';
    context.font = '700 19px Cairo, sans-serif';
    context.fillText(
      round.winner === 'draw'
        ? options.lang === 'ar' ? 'تعادل' : 'DRAW'
        : round.winner === 'player'
        ? options.lang === 'ar' ? 'فزت' : 'WIN'
        : options.lang === 'ar' ? 'خسرت' : 'LOSS',
      width - 102,
      y + 48
    );
  });

  context.textAlign = 'center';
  context.fillStyle = '#64748b';
  context.font = '600 18px Cairo, sans-serif';
  context.fillText('ANIME CLASH: HIDDEN POWER', width / 2, height - 72);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('Could not export the match result image.'));
    }, 'image/png');
  });
}
