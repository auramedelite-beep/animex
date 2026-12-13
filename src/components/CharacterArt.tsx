import React, { useState } from 'react';
import { AnimeCard } from '../types/game';

interface Props {
  card: AnimeCard;
  className?: string;
}

export const CharacterArt: React.FC<Props> = React.memo(({ card, className = '' }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !card.imageUrl) {
    return (
      <div
        className={`app-character-art-fallback w-full h-full flex items-center justify-center font-display text-2xl font-black text-white/70 ${className}`}
        style={{
          background: `linear-gradient(135deg, ${card.visual.bgGradient[0]}, ${card.visual.bgGradient[1]})`,
        }}
      >
        {card.name.slice(0, 2).toUpperCase()}
      </div>
    );
  }

  return (
    <img
      src={card.imageUrl}
      alt={card.name}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover object-top select-none ${className}`}
      draggable={false}
    />
  );
});
